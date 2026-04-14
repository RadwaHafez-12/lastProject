"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { Controller } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { FaShieldAlt } from 'react-icons/fa'
import { FaStar, FaTruckFast } from 'react-icons/fa6'
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from 'zod'
import { formSchema, signupdatatype } from './signup.schema'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'



export default function Signup() {

 const router = useRouter()

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },

    resolver:zodResolver(formSchema)

  })

  async function SignUp(values :signupdatatype)  {

   const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup" ,{
      body:JSON.stringify(values),
      method:"POST",
      headers:{
        "Content-Type" :"application/json"
      }
    })


    const final =await res.json()
    console.log(final);
    
if(res.ok){
  toast.success("sign up successfully" ,{
     position:"top-center",
    richColors:true,
  })

  router.push("/login")
}else{
  toast.error("error in sign up" ,{
    position:"top-center",
    richColors:true,
  })
}


  }
  return (
    <div className='grid grid-cols-6'>

      <div className='col-span-3'>
        <div className="hidden lg:flex col-span-3  p-12 flex-col justify-center">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to <span className="text-green-600">FreshCart</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 p-2 rounded-lg text-white">
                <FaStar className='w-[24] h-[24]' />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Premium Quality</h3>
                <p className="text-gray-600 text-sm">Premium quality products sourced from trusted suppliers.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-600 p-2 rounded-lg text-white">
                <FaTruckFast className='w-[24] h-[24]' />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Fast Delivery</h3>
                <p className="text-gray-600 text-sm">Same-day delivery available in most areas.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-600 p-2 rounded-lg text-white">
                <FaShieldAlt className='w-[24] h-[24]' />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Secure Shopping</h3>
                <p className="text-gray-600 text-sm">Your data and payments are completely secure.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* right side */}
      <div className=' w-10/12 m-auto col-span-3 bg-white p-8 md:p-10  flex flex-col justify-center shadow-2xl'>
        <div className="text-center ">
          <h1 className='text-4xl font-bold  '> Create Your Account
          </h1>
          <h2 className='text-lg  '>Start your fresh journey with us today</h2>

        </div>
        <form onSubmit={form.handleSubmit(SignUp)} className="space-y-3" >

          {/* name */}
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className='text-gray-600' htmlFor={field.name}>Name</FieldLabel>
                <Input
                  className='p-5'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your name"
                  autoComplete="off"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />



          {/* email */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className='text-gray-600' htmlFor={field.name}>Email</FieldLabel>
                <Input
                  className='p-5'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your Email"
                  autoComplete="off"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />


          {/* password */}

          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className='text-gray-600' htmlFor={field.name}>Password</FieldLabel>
                <Input
                  className='p-5'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Password"
                  autoComplete="off"
                  type='password'
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* repassword */}
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className='text-gray-600' htmlFor={field.name}>Confirm Password</FieldLabel>
                <Input
                  className='p-5'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Confirm Password"
                  autoComplete="off"
                  type='password'
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {/* phone */}
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className='text-gray-600' htmlFor={field.name}>Phone Number</FieldLabel>
                <Input
                  className='p-5'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder=" Enter your Phone Number "
                  autoComplete="off"
                  type='tel'
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Button type='submit' className=' text-lg w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-lg font-semibold  mt-3 '>
            Create My Account
          </Button>

        </form>

      </div>
    </div>
  )
}

