export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Built with Next.js, Tailwind CSS, and Framer Motion
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Sahil. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
