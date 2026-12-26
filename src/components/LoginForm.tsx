import {useRef} from "react";

interface CustomInputProps{
    placeholder?: string;
    ref?: React.Ref<HTMLInputElement>
}

const CustomInput = ({placeholder, ref}:CustomInputProps) => {
return <input ref={ref} placeholder={placeholder} className="border px-4 py-2"/>
}

const LoginForm = () =>{
    const emailref = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        emailref.current?.focus()
    }

    return (
        <>
          <div className="text-center space-x-4 mt-24">
              <CustomInput placeholder="Email" ref={emailref}/>
              <button
                  onClick={handleFocus}
                  className="bg-cf-dark-gray text-white py-2 px-4">
                  Focus Email
              </button>
          </div>
        </>
    )
}
export default LoginForm