function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#50795C] text-white px-8 py-3 rounded-xl hover:bg-[#34553D] transition-colors cursor-pointer"
    >
      {children}
    </button>
  )
}

export default Button
