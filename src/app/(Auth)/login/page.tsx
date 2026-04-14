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
import { toast } from 'sonner'
import { redirect, useRouter } from 'next/navigation'
import { formLoginSchema, logindatatype } from './login.schema'
import { loginAction } from './login.action'
import {signIn} from "next-auth/react"




export default function login() {

  const router = useRouter()

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },

    resolver: zodResolver(formLoginSchema)

  })


  async function Login(values: logindatatype) {

  //   const loginOk = await loginAction(values)

  

  signIn( "credentials" , { ...values , redirect:true ,callbackUrl:"/"} )
        
 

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
    <div className=' mt-9 w-10/12 m-auto col-span-3 bg-white p-8 md:p-10  flex flex-col justify-center shadow-2xl'>
      <div className="text-center mb-8 ">
        <div className="flex items-center justify-center mb-4">
          <span className="text-3xl font-bold text-green-600">
            Fresh<span className="text-gray-800">Cart</span>
          </span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
        <p className="text-gray-600">Sign in to continue your fresh shopping experience</p>
      </div>


      <form onSubmit={form.handleSubmit(Login)} className="space-y-3" >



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





        <Button type='submit' className=' text-lg w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-lg font-semibold  mt-3 '>
          Login
        </Button>

      </form>

    </div>
  </div>
)
}
