import { useState } from 'react'

export default function LintTest( { enabled } ) {
  if (enabled) {
    const [count] = useState(0)
    return <div>{count}</div>
  }
  return <div>ok</div>
}
