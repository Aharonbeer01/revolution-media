/*
 * One rebuilt page: the view's server HTML, plus the attribute the styles and
 * site.js read to know which page this is.
 */
export function View({ view, html, pageKey }: { view: string; html: string; pageKey?: string }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.setAttribute("data-view",${JSON.stringify(view)})`,
        }}
      />
      <main
        className="view"
        id="main"
        data-view={view}
        data-key={pageKey}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}
