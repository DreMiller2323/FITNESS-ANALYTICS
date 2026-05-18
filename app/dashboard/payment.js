const stripe = Stripe('pk_test_51JzaQzHcuv681Rx0gQOpuAmSnQHLTkrMHIlXGq0dMcuhw8a5atgCMD1m8jZHCVMOWXnuVesVo1hVZfmACBnMOV3700IPuLxcjc');

const appearance = { /* appearance */ };
const options = {
  layout: {
    type: 'tabs',
    defaultCollapsed: false,
  }
};
const elements = stripe.elements({ clientSecret, appearance });
const paymentElement = elements.create('payment', options);
paymentElement.mount('#payment-element');