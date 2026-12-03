<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>MovieNest XML Sitemap</title>
        <style>
          :root { color-scheme: dark; --bg:#0b1120; --panel:#111b2e; --line:#26344d; --text:#edf2fb; --muted:#9eacc2; --accent:#f59e0b; --link:#93c5fd; }
          * { box-sizing:border-box; }
          body { margin:0; padding:40px 20px; background:var(--bg); color:var(--text); font:15px/1.55 Arial,Helvetica,sans-serif; }
          main { max-width:1080px; margin:0 auto; }
          header { padding:28px 30px; border:1px solid var(--line); border-radius:18px; background:linear-gradient(135deg,#17243a,#101827); }
          .brand { color:var(--accent); font-size:13px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; }
          h1 { margin:8px 0; font-size:clamp(27px,5vw,38px); letter-spacing:-.03em; }
          .intro { max-width:680px; margin:0; color:var(--muted); }
          .summary { display:flex; flex-wrap:wrap; gap:12px; margin:20px 0; }
          .stat { min-width:150px; padding:14px 18px; border:1px solid var(--line); border-radius:12px; background:var(--panel); }
          .stat strong { display:block; font-size:23px; }
          .stat span { color:var(--muted); font-size:12px; }
          .table-wrap { overflow:hidden; border:1px solid var(--line); border-radius:14px; background:var(--panel); }
          .table-head { display:flex; justify-content:space-between; gap:12px; padding:17px 20px; border-bottom:1px solid var(--line); }
          .table-head h2 { margin:0; font-size:16px; }
          .table-head span { color:var(--muted); font-size:12px; }
          table { width:100%; border-collapse:collapse; }
          th,td { padding:13px 18px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }
          th { color:var(--muted); font-size:11px; letter-spacing:.08em; text-transform:uppercase; }
          tr:last-child td { border-bottom:0; }
          tbody tr:hover { background:#17243a; }
          td:first-child { width:58px; color:var(--muted); }
          td:last-child { width:190px; color:var(--muted); white-space:nowrap; font-size:13px; }
          a { color:var(--link); text-decoration:none; overflow-wrap:anywhere; }
          a:hover { color:#fff; text-decoration:underline; }
          footer { padding:18px 4px; color:var(--muted); font-size:12px; }
          @media(max-width:640px) {
            body { padding:18px 12px; }
            header { padding:22px 18px; }
            th,td { padding:11px 10px; }
            td:last-child { width:auto; white-space:normal; }
            th:first-child,td:first-child { display:none; }
            .table-head { align-items:flex-start; flex-direction:column; }
          }
        </style>
      </head>
      <body>
        <main>
          <header>
            <div class="brand">MovieNest</div>
            <h1>XML Sitemap</h1>
            <p class="intro">This sitemap lists the public pages MovieNest makes available to search engines. It is generated automatically from the website's indexable content.</p>
          </header>
          <section class="summary" aria-label="Sitemap summary">
            <div class="stat"><strong><xsl:value-of select="count(sm:urlset/sm:url)"/></strong><span>URLs listed</span></div>
            <div class="stat"><strong>XML</strong><span>Search-engine sitemap format</span></div>
          </section>
          <section class="table-wrap">
            <div class="table-head"><h2>Pages included in this sitemap</h2><span>Canonical MovieNest URLs</span></div>
            <table>
              <thead><tr><th>No.</th><th>Page URL</th><th>Last modified</th></tr></thead>
              <tbody>
                <xsl:for-each select="sm:urlset/sm:url">
                  <tr>
                    <td><xsl:value-of select="position()"/></td>
                    <td><a><xsl:attribute name="href"><xsl:value-of select="sm:loc"/></xsl:attribute><xsl:value-of select="sm:loc"/></a></td>
                    <td>
                      <xsl:choose>
                        <xsl:when test="sm:lastmod"><xsl:value-of select="substring(sm:lastmod,1,10)"/></xsl:when>
                        <xsl:otherwise>Not specified</xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </section>
          <footer>This visual presentation is for people. Search engines receive the original XML sitemap data.</footer>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
