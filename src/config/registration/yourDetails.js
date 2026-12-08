export default {
  id: 'yourDetails',
  stepLabel: 'Your Details',
  title: 'Your details',
  description:
    'Tell us who you are so we can link the product to you',

  type: 'form',

  fields: [
    {
      name: 'firstName',
      label: 'First name',
      component: 'BaseInput',
      type: 'text',
      colSpan: 1,
      rules: {
        required: true
      }
    },
    {
      name: 'lastName',
      label: 'Last name',
      component: 'BaseInput',
      type: 'text',
      colSpan: 1,
      rules: {
        required: true
      }
    },
    {
      name: 'email',
      label: 'Email',
      component: 'BaseInput',
      type: 'email',
      colSpan: 2,
      rules: {
        required: true,
        email: true
      }
    },
    {
      name: 'phone',
      label: 'Phone (optional)',
      reviewLabel: 'Phone',
      component: 'BaseInput',
      type: 'tel',
      colSpan: 1,
      helperText: '8-15 digits, may start with +',
      rules: {
        pattern: /^\+?\d{8,15}$/
      }
    },
    {
      name: 'dateOfBirth',
      label: 'Date of birth',
      component: 'BaseInput',
      type: 'date',
      colSpan: 1,
      helperText: 'You must be at least 16 years old',
      rules: {
        required: true,
        minAge: 16
      }
    }
  ],

  reviewFields: [
    {
      names: ['firstName', 'lastName'],
      label: 'Name'
    },
    {
      name: 'email'
    },
    {
      name: 'phone'
    },
    {
      name: 'dateOfBirth'
    }
  ]
}