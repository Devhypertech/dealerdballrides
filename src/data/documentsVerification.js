/** Documents & Verification page — static demo data */

export const verificationBanner = {
  title: 'Account Verified',
  subtitle:
    'Your account has been successfully verified. You can now list vehicles and accept bookings.',
}

export const documentCategories = [
  {
    key: 'business',
    title: 'Business Documents',
    subtitle: 'Upload your business license and tax documents',
    icon: 'DescriptionOutlined',
    tint: 'rgba(59, 130, 246, 0.18)',
    tintBorder: 'rgba(59, 130, 246, 0.36)',
    iconColor: '#60a5fa',
  },
  {
    key: 'insurance',
    title: 'Insurance Proof',
    subtitle: 'Provide valid vehicle insurance certificates',
    icon: 'ArticleOutlined',
    tint: 'rgba(168, 85, 247, 0.18)',
    tintBorder: 'rgba(168, 85, 247, 0.36)',
    iconColor: '#c084fc',
  },
  {
    key: 'identity',
    title: 'Identity Verification',
    subtitle: 'Submit government-issued ID for verification',
    icon: 'BadgeOutlined',
    tint: 'rgba(34, 197, 94, 0.16)',
    tintBorder: 'rgba(34, 197, 94, 0.34)',
    iconColor: '#4ade80',
  },
]

export const uploadedDocuments = [
  {
    id: 'd1',
    title: 'Business License',
    meta: 'Uploaded: 15/01/2026    Expires: 15/01/2027',
    status: 'verified',
  },
  {
    id: 'd2',
    title: 'Insurance Certificate',
    meta: 'Uploaded: 20/01/2026    Expires: 20/01/2027',
    status: 'verified',
  },
  {
    id: 'd3',
    title: 'Driver’s License',
    meta: 'Uploaded: 10/01/2026    Expires: 10/05/2028',
    status: 'verified',
  },
  {
    id: 'd4',
    title: 'Vehicle Registration',
    meta: 'Uploaded: 20/02/2026    Expires: 31/12/2026',
    status: 'pending_review',
  },
]

export const importantInfoBullets = [
  'All documents must be clear, legible, and not expired.',
  'Document verification typically takes 1-3 business days.',
  'You’ll receive an email notification once your documents are verified.',
  'Update documents at least 30 days before expiry to avoid account suspension.',
]

