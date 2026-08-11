import { useLocation, Link } from 'react-router-dom'

const content: Record<string, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: `Last updated: August 2026

Internova ("we", "our") is committed to protecting your personal data in accordance with the Kenya Data Protection Act, 2019.

1. Data we collect
- Account information (name, email, phone, role)
- Student profile data (education, skills, CV, applications)
- Employer profile data (company details, job posts)
- Usage data (pages visited, applications submitted)

2. How we use data
- To match students with opportunities
- To enable applications and employer screening
- To send notifications about applications and opportunities
- To improve the platform

3. Sharing
We do not sell your data. We share relevant profile information with employers when you apply, and with institutions when verification is required.

4. Your rights
You may access, correct, or delete your data by contacting hello@internova.co.ke or through your account settings.

5. Contact
Data Protection Officer: privacy@internova.co.ke
Nairobi, Kenya`,
  },
  terms: {
    title: 'Terms of Service',
    body: `Last updated: August 2026

By using Internova you agree to these terms.

1. Eligibility
Students, employers, and institutions in Kenya (and later Africa) may register. You must provide accurate information.

2. Accounts
You are responsible for your account credentials. Employers must have authority to post on behalf of their organisation.

3. Opportunities & applications
Employers are responsible for the accuracy of postings. Internova is a platform and does not guarantee placement. Students must not misrepresent qualifications.

4. Prohibited use
Fraud, spam, discrimination, scraping, or any illegal activity is forbidden and may result in account termination.

5. Intellectual property
Platform content and branding belong to Internova. Your profile content remains yours; you grant us a licence to display it for matching purposes.

6. Limitation of liability
Internova is provided as-is. We are not liable for hiring decisions made by employers or outcomes of attachments.

7. Governing law
These terms are governed by the laws of Kenya.

Contact: legal@internova.co.ke`,
  },
  about: {
    title: 'About Internova',
    body: `Internova is Kenya's career-launch platform.

We connect university students, TVET trainees, polytechnic students, and recent graduates with attachments, internships, graduate trainee programmes, apprenticeships, and entry-level jobs.

Our mission is simple:
- Students should never struggle to find attachment opportunities.
- Employers should never struggle to find quality candidates.
- Universities should be able to track attachment progress.

Internova bridges education and employment — so that many attachments become full-time careers.

Built in Kenya, for Kenya, with plans to expand across Africa.`,
  },
}

export function LegalPage() {
  const { pathname } = useLocation()
  const key = pathname.replace(/^\//, '') || 'about'
  const doc = content[key] || content.about

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">{doc.title}</h1>
      <div className="prose prose-slate whitespace-pre-wrap text-slate-600 leading-relaxed">{doc.body}</div>
      <Link to="/" className="inline-block mt-10 text-primary font-medium hover:underline">
        ← Back to home
      </Link>
    </div>
  )
}
