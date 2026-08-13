export function emailLayout(content: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;background:#0a0e17;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#e8edf5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e17;padding:32px 0;">
      <tr>
        <td align="center">
          <table width="480" cellpadding="0" cellspacing="0" style="background:#111827;border:1px solid #1e293b;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;border-bottom:1px solid #1e293b;">
                <span style="font-size:20px;font-weight:700;letter-spacing:0.08em;color:#e8edf5;">VOLT</span><span style="font-size:20px;font-weight:700;letter-spacing:0.08em;color:#00d4ff;">GRID</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">${content}</td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid #1e293b;font-size:12px;color:#64748b;">
                You received this email because of activity on your VoltGrid account.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function emailButton(label: string, href: string): string {
  return `<a href="${href}" style="display:inline-block;background:linear-gradient(135deg,#00d4ff,#7c3aed);color:#0a0e17;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:8px;font-size:14px;">${label}</a>`;
}
