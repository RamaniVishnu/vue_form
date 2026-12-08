export function createRegistrationPayload(values) {
  const isInStore = values.boughtFrom === 'inStore'

  return {
    personal: {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      dateOfBirth: values.dateOfBirth
    },

    product: {
      category: values.category,
      modelNumber: values.modelNumber,
      purchaseDate: values.purchaseDate,

      boughtFrom: isInStore ? 'in-store' : 'online',

      ...(isInStore && {
        storeName: values.storeName
      }),

      receiveTips: values.sendTips
    },

    confirmed: true
  }
}