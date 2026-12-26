import Link from "fumadocs-core/link"
import { Files, Folder } from "fumadocs-ui/components/files"
import { ArrowUpRightIcon, FileIcon } from "lucide-react"

export { Files, Folder }

interface FileLinkProps {
  name: string
  href: string
  description?: string
}

/**
 * A file in a fumadocs `<Files>` tree that links to a page. External links get an arrow icon.
 */
export function FileLink({ name, href, description }: FileLinkProps) {
  const external = /^https?:\/\//.test(href)
  return (
    <Link
      href={href}
      className="hover:bg-fd-accent hover:text-fd-accent-foreground flex min-w-0 flex-row items-center gap-2 rounded-md px-2 py-1.5 text-sm [&_svg]:size-4 [&_svg]:shrink-0"
    >
      <FileIcon />
      <span className="shrink-0">{name}</span>
      {external && <ArrowUpRightIcon className="text-fd-muted-foreground" />}
      {description && <span className="text-fd-muted-foreground truncate">{description}</span>}
    </Link>
  )
}
