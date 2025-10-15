import { useEffect, useState } from 'react';

// Checks whether /resume.pdf is available at runtime and returns the URL or null
export default function useResumeUrl() {
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    // Try a HEAD request first to avoid downloading the file
    fetch('/resume.pdf', { method: 'HEAD' }).then(res => {
      if (!mounted) return;
      if (res.ok) setResumeUrl('/resume.pdf');
      else setResumeUrl(null);
    }).catch(() => {
      if (!mounted) return;
      setResumeUrl(null);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return resumeUrl;
}
