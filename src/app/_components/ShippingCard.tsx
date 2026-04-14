import { FaHeadset } from "react-icons/fa6";
import { MdLocalShipping, MdOutlineSecurity } from "react-icons/md";

export default function FeaturesSection() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50">
          <div className="bg-blue-50 text-blue-500 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
            <MdLocalShipping className="w-6 h-6" />          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">Free Shipping</h3>
            <p className="text-xs text-gray-500">On orders over 500 EGP</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50">
          <div className="bg-green-50 text-green-500 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
            <MdOutlineSecurity className="w-6 h-6" />

          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">Secure Payment</h3>
            <p className="text-xs text-gray-500">100% Secure Transaction</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50">
          <div className="bg-orange-50 text-orange-500 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">Easy Returns</h3>
            <p className="text-xs text-gray-500">14 Days Return Policy</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50">
          <div className="bg-purple-50 text-purple-500 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
            <FaHeadset className="h-6 w-6" />          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">24/7 Support</h3>
            <p className="text-xs text-gray-500">Dedicated Online Care</p>
          </div>
        </div>

      </div>
    </div>
  );
}