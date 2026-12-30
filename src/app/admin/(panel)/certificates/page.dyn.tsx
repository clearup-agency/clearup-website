import { requireAdmin } from '@/admin/auth';
import CertificatesManager from '@/admin/ui/CertificatesManager';
import { listCertificates } from '@/lib/certificates';

export const dynamic = 'force-dynamic';

/* «الشهادات»: issue training certificates and print their QR codes (see CertificatesManager). */
export default async function Certificates({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireAdmin();
  const q = (await searchParams).q ?? '';
  const rows = await listCertificates(q);
  return (
    <CertificatesManager
      query={q}
      certificates={rows.map((c) => ({
        id: c.id, code: c.code, studentName: c.studentName, courseName: c.courseName,
        cohort: c.cohort, hours: c.hours, trainerName: c.trainerName,
        issuedAt: c.issuedAt, status: c.status,
      }))}
    />
  );
}
