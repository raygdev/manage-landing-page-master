import React from 'react'

interface ButtonProps {
    children: React.ReactNode
    variant: "light" | "dark"
}

const Button: React.FC<ButtonProps> = (props) => {
  const variant = props.variant

  return (
    <button className={`button ${variant}`} {...props}>
        {props.children}
    </button>
  )
}

export default Button