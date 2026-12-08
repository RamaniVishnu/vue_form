export default {
  id: 'productDetails',
  stepLabel: 'Product Details',
  title: 'Product details',
  description:
    'Find the model number on the box or on the back of your product',

  type: 'form',

  fields: [
    {
  name: 'category',
  label: 'Category',
  component: 'BaseSelect',
  colSpan: 1,
  placeholder: 'Select category',
  options: [],
  optionsSource: 'products/categoryOptions',
  optionsLimit: 10,
  rules: {
    required: true
  }
},
    {
      name: 'modelNumber',
      label: 'Model number',
      component: 'BaseInput',
      type: 'text',
      colSpan: 1,
      helperText: 'Format: AB1234/01',

      rules: {
        required: true,
        pattern: /^[A-Z]{2}\d{4}\/\d{2}$/
      }
    },
    {
      name: 'purchaseDate',
      label: 'Purchase date',
      component: 'BaseInput',
      type: 'date',
      colSpan: 2,
      helperText: 'Within the last 5 years',

      rules: {
        required: true,
        maxPastYears: 5
      }
    },
    {
      name: 'boughtFrom',
      label: 'Bought From',
      component: 'BaseRadio',
      colSpan: 2,

      options: [
        {
          label: 'Online',
          value: 'online'
        },
        {
          label: 'In-store',
          value: 'inStore'
        }
      ],

      rules: {
        required: true
      }
    },
    {
      name: 'storeName',
      label: 'Store name',
      component: 'BaseInput',
      type: 'text',
      colSpan: 2,
      helperText: 'Required for in-store purchases',

      visibleWhen: {
        field: 'boughtFrom',
        value: 'inStore'
      },

      rules: {
        required: true
      }
    },
    {
      name: 'sendTips',
      label:
        'Send me tips for getting the most out of my product',

      reviewLabel: 'Product tips',
      component: 'BaseCheckbox',
      colSpan: 2,
      defaultValue: false,
      hideLabel: true
    }
  ]
}