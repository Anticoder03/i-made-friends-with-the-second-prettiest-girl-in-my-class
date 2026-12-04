import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToHash } from '../lib/format'

export default function ScrollLink({ href, children, onClick, ...rest }) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = (event) => {
    if (!href?.startsWith('#')) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onClick?.()
    if (location.pathname === '/') {
      scrollToHash(href)
      window.history.replaceState(null, '', href)
    } else {
      navigate(`/${href}`)
    }
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
