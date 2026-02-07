
const Input= ({
    label='',
   name='',
   type='text',
   inputClassName='',
   className='',
   isRequired=false,
   placeholder='',
   value='',
    onChange
   }
) =>{
    return (
    <div className={`flex flex-col gap-2  my-2 ${className}`}>
        <label htmlFor={name} className={`text-sm font-medium text-gray-700  `}>{label}
        </label>
        <input type={type} id={name} name={name} className={`border-2 bg-gray-300 border-gray-300 p-2 rounded-m
          focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputClassName}`} placeholder={placeholder} 
          required={isRequired}  onChange={onChange}/>     
    </div>
  )
}

export default Input