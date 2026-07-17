function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-8 py-4 text-sm text-slate-600">
      <div className="flex items-center justify-between">
        <p>© 2026 Algoryx. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-900 transition">Privacy</a>
          <a href="#" className="hover:text-slate-900 transition">Terms</a>
          <a href="#" className="hover:text-slate-900 transition">Help</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
