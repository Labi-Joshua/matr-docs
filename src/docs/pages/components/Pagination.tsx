import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { PgnPagination } from '../../components/PgnPagination'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Pagination.css'

const paginationCode = [
  'import { useState } from "react";',
  'import { Pagination } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [page, setPage] = useState(1);',
  '  const [mobilePage, setMobilePage] = useState(1);',
  '',
  '  return (',
  '    <>',
  '      {/* Button group: Previous, page numbers, Next */}',
  '      <Pagination',
  '        variant="button-group"',
  '        page={page}',
  '        totalPages={10}',
  '        onPageChange={setPage}',
  '        listView',
  '        totalDataCounter={false}',
  '        firstLastButton={false}',
  '        goToPage={false}',
  '      />',
  '',
  '      {/* Mobile: Previous, "1-50 of 200", Next */}',
  '      <Pagination',
  '        variant="button-group"',
  '        mobile',
  '        page={mobilePage}',
  '        totalPages={4}',
  '        totalItems={200}',
  '        pageSize={50}',
  '        onPageChange={setMobilePage}',
  '        totalDataCounter',
  '      />',
  '    </>',
  '  );',
  '}',
].join('\n')

export default function PaginationPage() {
  const page = findPage(DOCS.pagination)!
  const { prev, next } = neighbours(page)
  const [current, setCurrent] = useState(1)
  const [mobileCurrent, setMobileCurrent] = useState(1)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Navigation"
        title="Pagination"
        lede="Splits large amounts of content into multiple pages for better organization and navigation."
        chips={['1 component', '10 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="pagination">
        <h2 className="docs-h2" id="pagination">Pagination</h2>
        <p className="docs-p">Button group, simple, square buttons and table footers, each with a mobile version.</p>
        <DocExample code={paginationCode} filename="Pagination.tsx" stack>
          <PgnPagination
            variant="button-group"
            page={current}
            totalPages={10}
            onPageChange={setCurrent}
            listView
            totalDataCounter={false}
          />
          <PgnPagination
            variant="button-group"
            mobile
            page={mobileCurrent}
            totalPages={4}
            totalItems={200}
            pageSize={50}
            onPageChange={setMobileCurrent}
            totalDataCounter
          />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Total Data Counter', values: 'True, False', defaultValue: 'true' },
            { name: '', values: 'True, False', defaultValue: 'true' },
            { name: 'List View', values: 'True, False', defaultValue: 'true' },
            { name: 'First & Last Button', values: 'True, False', defaultValue: 'true' },
            { name: 'Go to Page', values: 'True, False', defaultValue: 'true' },
            {
              name: 'Variant',
              values: 'Button Group, Simple, Square Buttons, Table Footer, Table Footer Advanced',
              defaultValue: 'Button Group',
            },
            { name: 'Mobile', values: 'False, True', defaultValue: 'False' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Pagination used on this page. Copy the files into your project.</p>
        <DocSource
          label="Pagination source"
          files={[
            { name: 'PgnPagination.tsx', path: 'docs/components/PgnPagination.tsx' },
            { name: 'PgnPagination.css', path: 'docs/components/PgnPagination.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
