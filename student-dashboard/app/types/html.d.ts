// Nieuwe HTML-attributen die nog niet in @types/react staan.
// - command + commandfor: een knop opent of sluit een <dialog> zonder JavaScript
//   (Invoker Commands, → les Accessibility: "<dialog> via command="show-modal"").
// - closedby="any": light dismiss, klikken naast de dialog sluit hem.
import 'react'

declare module 'react' {
  interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
    command?: 'show-modal' | 'close' | 'request-close'
    commandfor?: string
  }

  interface DialogHTMLAttributes<T> extends HTMLAttributes<T> {
    closedby?: 'any' | 'closerequest' | 'none'
  }
}
