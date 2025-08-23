'use client';

import { UseFormReturn } from 'react-hook-form';
import { CheckoutFormData } from '@/lib/validation/checkout';

interface BillingStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

export default function BillingStep({ form }: BillingStepProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Billing Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Enter your billing address and contact information.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label htmlFor="billingFirstName" className="block text-sm font-medium text-gray-700">
            First Name *
          </label>
          <input
            type="text"
            id="billingFirstName"
            {...register('billingFirstName')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingFirstName && (
            <p className="mt-1 text-sm text-red-600">{errors.billingFirstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="billingLastName" className="block text-sm font-medium text-gray-700">
            Last Name *
          </label>
          <input
            type="text"
            id="billingLastName"
            {...register('billingLastName')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingLastName && (
            <p className="mt-1 text-sm text-red-600">{errors.billingLastName.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="md:col-span-2">
          <label htmlFor="billingEmail" className="block text-sm font-medium text-gray-700">
            Email Address *
          </label>
          <input
            type="email"
            id="billingEmail"
            {...register('billingEmail')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.billingEmail.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="md:col-span-2">
          <label htmlFor="billingPhone" className="block text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            id="billingPhone"
            {...register('billingPhone')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingPhone && (
            <p className="mt-1 text-sm text-red-600">{errors.billingPhone.message}</p>
          )}
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <label htmlFor="billingCompany" className="block text-sm font-medium text-gray-700">
            Company (Optional)
          </label>
          <input
            type="text"
            id="billingCompany"
            {...register('billingCompany')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingCompany && (
            <p className="mt-1 text-sm text-red-600">{errors.billingCompany.message}</p>
          )}
        </div>

        {/* Address Line 1 */}
        <div className="md:col-span-2">
          <label htmlFor="billingAddress1" className="block text-sm font-medium text-gray-700">
            Address Line 1 *
          </label>
          <input
            type="text"
            id="billingAddress1"
            {...register('billingAddress1')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingAddress1 && (
            <p className="mt-1 text-sm text-red-600">{errors.billingAddress1.message}</p>
          )}
        </div>

        {/* Address Line 2 */}
        <div className="md:col-span-2">
          <label htmlFor="billingAddress2" className="block text-sm font-medium text-gray-700">
            Address Line 2 (Optional)
          </label>
          <input
            type="text"
            id="billingAddress2"
            {...register('billingAddress2')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingAddress2 && (
            <p className="mt-1 text-sm text-red-600">{errors.billingAddress2.message}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label htmlFor="billingCity" className="block text-sm font-medium text-gray-700">
            City *
          </label>
          <input
            type="text"
            id="billingCity"
            {...register('billingCity')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingCity && (
            <p className="mt-1 text-sm text-red-600">{errors.billingCity.message}</p>
          )}
        </div>

        {/* State */}
        <div>
          <label htmlFor="billingState" className="block text-sm font-medium text-gray-700">
            State/Province *
          </label>
          <input
            type="text"
            id="billingState"
            {...register('billingState')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingState && (
            <p className="mt-1 text-sm text-red-600">{errors.billingState.message}</p>
          )}
        </div>

        {/* Postal Code */}
        <div>
          <label htmlFor="billingPostalCode" className="block text-sm font-medium text-gray-700">
            Postal Code *
          </label>
          <input
            type="text"
            id="billingPostalCode"
            {...register('billingPostalCode')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
          {errors.billingPostalCode && (
            <p className="mt-1 text-sm text-red-600">{errors.billingPostalCode.message}</p>
          )}
        </div>

        {/* Country */}
        <div>
          <label htmlFor="billingCountry" className="block text-sm font-medium text-gray-700">
            Country *
          </label>
          <select
            id="billingCountry"
            {...register('billingCountry')}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          >
            <option value="USA">United States</option>
            <option value="CAN">Canada</option>
            <option value="MEX">Mexico</option>
            <option value="GBR">United Kingdom</option>
            <option value="DEU">Germany</option>
            <option value="FRA">France</option>
            <option value="ITA">Italy</option>
            <option value="ESP">Spain</option>
            <option value="AUS">Australia</option>
            <option value="JPN">Japan</option>
          </select>
          {errors.billingCountry && (
            <p className="mt-1 text-sm text-red-600">{errors.billingCountry.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
