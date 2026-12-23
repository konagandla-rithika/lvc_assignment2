export function validateRegistration({ name, email, phone, password, confirm }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address'
  if (!/^\d{10}$/.test(phone)) errors.phone = 'Phone number must be 10 digits'
  if (password.length < 6) errors.password = 'Password must be at least 6 characters'
  if (password !== confirm) errors.confirm = 'Passwords do not match'
  return errors
}

export function validateSubmission({ answer, link }) {
  const errors = {}
  if (answer.trim().length < 10) errors.answer = 'Answer must be at least 10 characters'
  if (link && !/^https?:\/\/\S+$/.test(link)) errors.link = 'Link must start with http:// or https://'
  return errors
}
