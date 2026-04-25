import './form.css'
function FormCostum({label,values,types,placeholder,change}){
    return (
        <div className="formMain">
            <label className='label' htmlFor="">{label}</label><br />
            <input  className='input'
            type={types} 
            value={values}
            onChange={change}
            placeholder={placeholder}
            />
        </div>
    )
}

export default FormCostum