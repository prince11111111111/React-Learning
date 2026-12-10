import React from 'react'
import capitalize from '../functions/capitalize'

function Alert(props) {
  return (
    props.alert && <div className={`alert theme-${props.alert.type}`} role="alert">
  <div className="pe-3 d-flex">
    <h5 className="alert-heading  my-1">{capitalize(props.alert.type)}: </h5>
    <p className="fs-sm  mx-2 my-1">{props.alert.message}</p>
  </div>
</div>
  )
}

export default Alert;
