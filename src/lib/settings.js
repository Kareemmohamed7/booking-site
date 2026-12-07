// بيانات التواصل الحقيقية للصالون بتتحط هنا.
// أي حقل سايبه فاضي بيتخفي من الموقع تلقائيًا (مفيش أرقام وهمية على الصفحة).
export const CONTACT = {
  phone: '',      // مثال: '01012345678'
  whatsapp: '',   // رقم الواتساب (لو مختلف عن التليفون)
  address: 'مدينة نصر، القاهرة',
}

export const hasPhone = !!CONTACT.phone.trim()
export const hasWhatsapp = !!CONTACT.whatsapp.trim()
export const waLink = hasWhatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}` : ''
