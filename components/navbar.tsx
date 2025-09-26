import Image from "next/image"

export function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Image src="/ripple-logo.png" alt="Ripple" width={300} height={100} className="h-24 w-auto" />
          </div>
        </div>
      </div>
    </nav>
  )
}
