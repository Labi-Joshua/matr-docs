import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { Table, TableCell, TableHeader, TblScaleToFit } from '../../components/TblTable'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Table.css'

const tableCode = [
  'import { Table } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Table variant="empty" title pagination />',
  '      <Table variant="team-directory" title pagination />',
  '      <Table variant="files-uploaded" title pagination />',
  '    </>',
  '  );',
  '}',
].join('\n')

const headerCode = [
  'import { TableHeader } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "flex", gap: 24 }}>',
  '      <TableHeader',
  '        dragButton',
  '        checkbox',
  '        leadIcon',
  '        label',
  '        labelText="Header"',
  '        sortButton',
  '        backgroundColor="white"',
  '        type="header"',
  '      />',
  '      <TableHeader labelText="Header" backgroundColor="grey" type="header" />',
  '    </div>',
  '  );',
  '}',
].join('\n')

const cellCode = [
  'import { TableCell } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 280px)", gap: 24 }}>',
  '      <TableCell variant="avatar-text-primary" userName="User Name" state="default" />',
  '      <TableCell variant="avatar-text-secondary" userName="User Name" state="default" />',
  '      <TableCell',
  '        variant="avatar-large-text-double-line"',
  '        userName="User Name"',
  '        descriptionText="Description"',
  '        state="default"',
  '      />',
  '      <TableCell variant="avatar-group" />',
  '    </div>',
  '  );',
  '}',
].join('\n')

/** Components / Data Display / Table (Figma "Table • Desktop" 39:6845). Section ids are listed in table.toc.ts. */
export default function TablePage() {
  const page = findPage(DOCS.table)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Table"
        lede="Organizes and displays structured data in rows and columns for better readability and management."
        chips={['3 components', '93 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="table">
        <h2 className="docs-h2" id="table">Table</h2>
        <p className="docs-p">Empty, team directory and uploaded-files tables, built from header and cell parts.</p>
        <DocExample code={tableCode} filename="Table.tsx" stack>
          <TblScaleToFit><Table variant="empty" /></TblScaleToFit>
          <TblScaleToFit><Table variant="team-directory" /></TblScaleToFit>
          <TblScaleToFit><Table variant="files-uploaded" /></TblScaleToFit>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Pagination', values: 'True, False', defaultValue: 'true' },
            { name: 'Title', values: 'True, False', defaultValue: 'true' },
            { name: 'Slot', values: 'Slot', defaultValue: '—' },
            { name: 'Variant', values: 'Empty, Team Directory, Files Uploaded', defaultValue: 'Empty' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="table-header">
        <h2 className="docs-h2" id="table-header">Table Header</h2>
        <p className="docs-p">Header cell with checkbox, icon, label and sort.</p>
        <DocExample code={headerCode} filename="TableHeader.tsx">
          <div style={{ width: 280 }}><TableHeader /></div>
          <div style={{ width: 280 }}><TableHeader backgroundColor="grey" /></div>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Drag Button', values: 'True, False', defaultValue: 'true' },
            { name: 'Checkbox', values: 'True, False', defaultValue: 'true' },
            { name: 'Lead Icon', values: 'True, False', defaultValue: 'true' },
            { name: 'Lead Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Label Text', values: 'Text', defaultValue: 'Header' },
            { name: 'Sort Button', values: 'True, False', defaultValue: 'true' },
            { name: 'Background Color', values: 'White, Grey', defaultValue: 'White' },
            { name: 'Type', values: 'Header, Checkbox Only, Empty header', defaultValue: 'Header' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="table-cell">
        <h2 className="docs-h2" id="table-cell">Table Cell</h2>
        <p className="docs-p">Body cells for text, avatars, badges and buttons, in Default, Hover and Selected states.</p>
        <DocExample code={cellCode} filename="TableCell.tsx">
          <div className="tbl-demo-cells">
            <TableCell variant="avatar-text-primary" />
            <TableCell variant="avatar-text-secondary" avatarIndex={1} />
            <TableCell variant="avatar-large-text-double-line" avatarIndex={2} />
            <TableCell variant="avatar-group" />
          </div>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'User Name', values: 'Text', defaultValue: 'User Name' },
            { name: 'Description Text', values: 'Text', defaultValue: 'Description' },
            { name: 'Text', values: 'Text', defaultValue: 'Text' },
            { name: 'Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Variant', values: 'Avatar - Text Primary, Avatar - Text Secondary, Avatar - Large & Text Double Line, Avata…', defaultValue: 'Text - Double Line' },
            { name: 'State', values: 'Default, Hover, Selected', defaultValue: 'Default' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Table, Table Header and Table Cell used on this page. Copy the files into your project.</p>
        <DocSource
          label="Table source"
          files={[
            { name: 'TblTable.tsx', path: 'docs/components/TblTable.tsx' },
            { name: 'TblTable.css', path: 'docs/components/TblTable.css' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
            { name: 'ThemedImg.tsx', path: 'components/ThemedImg.tsx' },
            { name: 'theme.ts', path: 'theme.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
