const Input = ({
  type,
  text,
  name,
  placeholder,
  handleOnChange,
  value,
  multiple,
}) => {
  return (
    <div className="flex flex-col mb-5 w-full font-['Inter']">
      <label
        htmlFor={name}
        className="mb-2 ml-1 text-sm font-bold text-[#184533] font-['Montserrat'] tracking-wide"
      >
        {text}
      </label>

      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        onChange={handleOnChange}
        value={value}
        {...(multiple ? { multiple } : {})}
        className="w-full px-5 py-3.5 rounded-2xl border border-[#dce7d7] bg-[#f8fbf7] text-[#184533] placeholder:text-gray-400 outline-none transition-all duration-300 shadow-sm focus:border-[#0f5c3a] focus:bg-white focus:ring-4 focus:ring-[#0f5c3a]/10 focus:shadow-lg hover:border-[#bfd3c5]"
      />
    </div>
  );
};

export default Input;
