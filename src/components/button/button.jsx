import './button.css'
function ButtonCostum({name,handlerBtnCta}){
    return(
        <button className='button' onClick={handlerBtnCta}>{name}</button>
    )
}

export default ButtonCostum