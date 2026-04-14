
"use client"

import { shippingAddressType } from "@/types/order.type";
import { useContext } from "react";
import { useForm, Controller } from "react-hook-form";
import { cashOrder, visaOrder } from "../_actions/order.action";
import { cardcontext } from "../_context/CartContextProvider";

export default function Order() {
    const form = useForm({
        defaultValues: {
            city: "",
            details: "",
            phone: "",
            postalCode: "",
            paymentMethod: "cash", 
        },
    });

    const { cartId } = useContext(cardcontext) as any;

    async function handelPayement(value: shippingAddressType['shippingAddress'] & { paymentMethod: string }) {
        console.log("Form Values:", value);

        const userData: shippingAddressType = {
            shippingAddress: {
                city: value.city,
                phone: value.phone,
                details: value.details,
                postalCode: value.postalCode,
            }
        };

        if (value.paymentMethod === "cash") {
            const res = await cashOrder(cartId, userData);
            console.log("Cash order success:", res);
        } 
        else if (value.paymentMethod === "visa") {
            const res = await visaOrder(cartId, userData);
            console.log("Visa order response:", res);

            window.open(res.session.url)

           
        }
    }

    return (
        <form
            onSubmit={form.handleSubmit(handelPayement)}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4"
        >
            <div className="lg:col-span-2 space-y-6">

                <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                    <div className="bg-green-600 px-6 py-4 text-white">
                        <h2 className="font-bold text-lg">Shipping Address</h2>
                        <p className="text-sm text-green-100">Where should we deliver?</p>
                    </div>

                    <div className="p-6 space-y-5">
                        {/* CITY */}
                        <Controller
                            name="city"
                            control={form.control}
                            rules={{ required: "City is required" }}
                            render={({ field, fieldState }) => (
                                <div>
                                    <input
                                        {...field}
                                        placeholder="City"
                                        className={`w-full px-4 py-3 border-2 rounded-xl focus:border-green-500 outline-none ${fieldState.error ? 'border-red-500' : ''}`}
                                    />
                                    {fieldState.error && <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>}
                                </div>
                            )}
                        />

                        {/* POSTAL CODE */}
                        <Controller
                            name="postalCode"
                            control={form.control}
                            rules={{ required: "Postal Code is required" }}
                            render={({ field, fieldState }) => (
                                <div>
                                    <input
                                        {...field}
                                        placeholder="Postal Code"
                                        className={`w-full px-4 py-3 border-2 rounded-xl focus:border-green-500 outline-none ${fieldState.error ? 'border-red-500' : ''}`}
                                    />
                                    {fieldState.error && <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>}
                                </div>
                            )}
                        />

                        {/* DETAILS */}
                        <Controller
                            name="details"
                            control={form.control}
                            rules={{ required: "Address details are required" }}
                            render={({ field, fieldState }) => (
                                <div>
                                    <textarea
                                        {...field}
                                        placeholder="Street, building, apartment..."
                                        rows={3}
                                        className={`w-full px-4 py-3 border-2 rounded-xl resize-none outline-none focus:border-green-500 ${fieldState.error ? 'border-red-500' : ''}`}
                                    />
                                    {fieldState.error && <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>}
                                </div>
                            )}
                        />

                        {/* PHONE */}
                        <Controller
                            name="phone"
                            control={form.control}
                            rules={{
                                required: "Phone is required",
                                pattern: {
                                    value: /^01[0-9]{9}$/,
                                    message: "Invalid Egyptian phone number",
                                },
                            }}
                            render={({ field, fieldState }) => (
                                <div>
                                    <input
                                        {...field}
                                        placeholder="Phone (01xxxxxxxxx)"
                                        className={`w-full px-4 py-3 border-2 rounded-xl focus:border-green-500 outline-none ${fieldState.error ? 'border-red-500' : ''}`}
                                    />
                                    {fieldState.error && <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>}
                                </div>
                            )}
                        />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                    <div className="bg-green-600 px-6 py-4 text-white">
                        <h2 className="font-bold text-lg">Payment Method</h2>
                    </div>

                    <div className="p-6 space-y-4">
                        <Controller
                            name="paymentMethod"
                            control={form.control}
                            render={({ field }) => (
                                <div className="space-y-4">
                                    {/* CASH */}
                                    <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${field.value === 'cash' ? 'border-green-500 bg-green-50' : ''}`}>
                                        <input
                                            type="radio"
                                            value="cash"
                                            checked={field.value === "cash"}
                                            onChange={() => field.onChange("cash")}
                                            className="accent-green-600 w-5 h-5"
                                        />
                                        <div>
                                            <p className="font-semibold">Cash on Delivery</p>
                                            <p className="text-sm text-gray-500">Pay when you receive your order</p>
                                        </div>
                                    </label>

                                    {/* VISA */}
                                    <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${field.value === 'visa' ? 'border-green-500 bg-green-50' : ''}`}>
                                        <input
                                            type="radio"
                                            value="visa"
                                            checked={field.value === "visa"}
                                            onChange={() => field.onChange("visa")}
                                            className="accent-green-600 w-5 h-5"
                                        />
                                        <div>
                                            <p className="font-semibold">Pay Online</p>
                                            <p className="text-sm text-gray-500">Visa / Mastercard / Digital Wallets</p>
                                        </div>
                                    </label>
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border shadow-sm p-5 h-fit sticky top-4">
                <h2 className="font-bold text-lg mb-4">Order Summary</h2>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>894 EGP</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping</span>
                        <span className="text-green-600">FREE</span>
                    </div>
                    <hr className="my-2" />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>894 EGP</span>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full mt-5 bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition shadow-md active:scale-[0.98]"
                >
                    Place Order
                </button>
            </div>
        </form>
    );
}