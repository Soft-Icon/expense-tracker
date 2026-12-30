import './ExpenseList.css'

export function ExpenseItem({title, amount, category, id, onDelete}){
    return(
        // The outer container wrapper
        <div className="item-container">

            {/* wrapper for the category and title */}


                 <div className="cat-container">
                <p className='title-body'> {title} </p> 
                <p className='sub-text-category'>{category}</p>
            </div>  
            
            {/* wrapper for the amount and delete icon */}
            <div className="amount-delete-container">
                <p className='amount'> ₦{Number(amount).toLocaleString()} </p>
                <button 
                className="delete-btn" onClick={()=> onDelete(id)}> 
                🗑️
                </button> 


            </div>               
        </div>
    );
}