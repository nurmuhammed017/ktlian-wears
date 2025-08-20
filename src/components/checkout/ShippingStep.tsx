'use client';

import { UseFormReturn } from 'react-hook-form';
import { CheckoutFormData } from '@/lib/validation/checkout';

interface ShippingStepProps {
  form: UseFormReturn<CheckoutFormData>;
}

export default function ShippingStep({ form }: ShippingStepProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const useSameAddressForShipping = watch('useSameAddressForShipping');

  // Copy billing address to shipping when checkbox is checked
  const handleSameAddressChange = (checked: boolean) => {
    if (checked) {
      setValue('shippingFirstName', watch('billingFirstName'));
      setValue('shippingLastName', watch('billingLastName'));
      setValue('shippingCompany', watch('billingCompany'));
      setValue('shippingAddress1', watch('billingAddress1'));
      setValue('shippingAddress2', watch('billingAddress2'));
      setValue('shippingCity', watch('billingCity'));
      setValue('shippingState', watch('billingState'));
      setValue('shippingPostalCode', watch('billingPostalCode'));
      setValue('shippingCountry', watch('billingCountry'));
      setValue('shippingPhone', watch('billingPhone'));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Shipping Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Enter your shipping address or use the same as billing.
        </p>
      </div>

      {/* Same Address Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="useSameAddressForShipping"
          {...register('useSameAddressForShipping')}
          onChange={(e) => handleSameAddressChange(e.target.checked)}
          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
        />
        <label htmlFor="useSameAddressForShipping" className="ml-2 block text-sm text-gray-900">
          Use the same address for shipping
        </label>
      </div>

      {!useSameAddressForShipping && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label htmlFor="shippingFirstName" className="block text-sm font-medium text-gray-700">
              First Name *
            </label>
            <input
              type="text"
              id="shippingFirstName"
              {...register('shippingFirstName')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingFirstName && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingFirstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="shippingLastName" className="block text-sm font-medium text-gray-700">
              Last Name *
            </label>
            <input
              type="text"
              id="shippingLastName"
              {...register('shippingLastName')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingLastName && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingLastName.message}</p>
            )}
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <label htmlFor="shippingCompany" className="block text-sm font-medium text-gray-700">
              Company (Optional)
            </label>
            <input
              type="text"
              id="shippingCompany"
              {...register('shippingCompany')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingCompany && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingCompany.message}</p>
            )}
          </div>

          {/* Address Line 1 */}
          <div className="md:col-span-2">
            <label htmlFor="shippingAddress1" className="block text-sm font-medium text-gray-700">
              Address Line 1 *
            </label>
            <input
              type="text"
              id="shippingAddress1"
              {...register('shippingAddress1')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingAddress1 && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingAddress1.message}</p>
            )}
          </div>

          {/* Address Line 2 */}
          <div className="md:col-span-2">
            <label htmlFor="shippingAddress2" className="block text-sm font-medium text-gray-700">
              Address Line 2 (Optional)
            </label>
            <input
              type="text"
              id="shippingAddress2"
              {...register('shippingAddress2')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingAddress2 && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingAddress2.message}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label htmlFor="shippingCity" className="block text-sm font-medium text-gray-700">
              City *
            </label>
            <input
              type="text"
              id="shippingCity"
              {...register('shippingCity')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingCity && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingCity.message}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label htmlFor="shippingState" className="block text-sm font-medium text-gray-700">
              State/Province *
            </label>
            <input
              type="text"
              id="shippingState"
              {...register('shippingState')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingState && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingState.message}</p>
            )}
          </div>

          {/* Postal Code */}
          <div>
            <label htmlFor="shippingPostalCode" className="block text-sm font-medium text-gray-700">
              Postal Code *
            </label>
            <input
              type="text"
              id="shippingPostalCode"
              {...register('shippingPostalCode')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingPostalCode && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingPostalCode.message}</p>
            )}
          </div>

          {/* Country */}
          <div>
            <label htmlFor="shippingCountry" className="block text-sm font-medium text-gray-700">
              Country *
            </label>
            <select
              id="shippingCountry"
              {...register('shippingCountry')}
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
            {errors.shippingCountry && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingCountry.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="md:col-span-2">
            <label htmlFor="shippingPhone" className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              id="shippingPhone"
              {...register('shippingPhone')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
            />
            {errors.shippingPhone && (
              <p className="mt-1 text-sm text-red-600">{errors.shippingPhone.message}</p>
            )}
          </div>
        </div>
      )}

      {useSameAddressForShipping && (
        <div className="bg-gray-50 rounded-md p-4">
          <p className="text-sm text-gray-600">
            Shipping address will be the same as your billing address.
          </p>
        </div>
      )}
    </div>
  );
}
