let todoUrl = `https://jsonplaceholder.typicode.com/todos`; 

const todoContainer =document.getElementById('todoContainer');
const todoForm = document.getElementById('todoForm');


const titleControl= document.getElementById('title');
const completedControl= document.getElementById('completed');


const addTodo = document.getElementById('addTodo');
const updateTodo = document.getElementById('updateTodo');


const spinner = document.getElementById('spinner');




function tooltip(){ 
     $(function () {
        $('[data-toggle="tooltip"]').tooltip()
        })
}


function snackbar(msg,icon){ 
        swal.fire({ 
           title:msg,
           icon:icon,
           timer:3000           
        })
}

let todoArr= [];



async function  fetchtodo(){
     spinner.classList.remove('d-none'); 
  try{ 
       let response = await fetch(todoUrl,{
                    method:'GET',
                    headers:{ 
                      "content-type":"application/json",
                       Auth:'Get token from' 
                    }
                })      
        let todos = await response.json();
            todoArr = todos;
            console.log(todoArr);
            createCards(todoArr) ;  
           

     }catch(err){ 
          snackbar(err,'error');
     }
     finally{ 
       spinner.classList.add('d-none');     
     }
}


fetchtodo();


function createCards(arr){ 
    let res =" "; 
    
    arr.forEach((ele)=>{ 
        res +=`<div class="col-md-4 mt-3 mb-4" id=${ele.id}>
                    <div class="card h-100">
                        <div class="card-header text-light text-center bg-info">
                              <h4>Status: ${ele.completed ? 'Completed':"Pending"}</h4>
                        </div>
                        <div class="card-body">
                            
                            <h4>${ele.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                             <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-pen-to-square"></i></button>
                             <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div> 
                </div>`                 
 });

  todoContainer.innerHTML= res ;
}


async function onSubmit(eve){

     eve.preventDefault();
          
     let newObj ={ 
         title:titleControl.value ,
         completed:completedControl.value ,
       }
        todoArr.unshift(newObj);
     spinner.classList.remove('d-none')
     
    try{ 
       let resonse = await fetch(todoUrl,{ 
                  method:'POST',
                  headers:{ 
                     'content-type':'application/json'
                  },
                  body:JSON.stringify(newObj)
            })
                  
           createSingleCard(newObj); 
       }catch(err){ 
            snackbar(err,'error');
       } finally{ 
         spinner.classList.add('d-none')
       }         

}


function createSingleCard(newObj){ 
    let div = document.createElement('div');
       div.id= newObj.id;
       div.className =`col-md-4 mt-3 mb-4`;
       div.innerHTML= ` <div class="card h-100">
                        <div class="card-header text-light text-center bg-info">
                              <h4>Status:${newObj.completed== 'yes' ? "Completed":'Pending'}</h4>
                        </div>
                        <div class="card-body">
                            
                            <h4>${newObj.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                             <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-pen-to-square"></i></button>
                             <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>`;
         todoContainer.prepend(div);
} 
 
 function onEdit(ele){
    let editId= ele.closest('.col-md-4').id; 
     localStorage.setItem('editId', editId);
    let editObj = todoArr.find(ele=>ele.id == editId);
  
    titleControl.value =editObj.title;
    completedControl.value =editObj.completed ===true ? "Completed":"Pending" ;
  

    addTodo.classList.add('d-none');
    updateTodo.classList.remove('d-none');
 
    window.scrollTo({top:0,behavior:'smooth'});
 
}


async function onUpdate(){
     spinner.classList.remove('d-none')
     
    let updateId= localStorage.getItem('editId');
    let updateUrl = `${todoUrl}/${updateId}`;

    let updateObj={ 
            title:titleControl.value ,
            completed:completedControl.value===true ? 'Completed':'Pending' ,

    }


    try{ 

          let response = await fetch(todoUrl,{ 
                    method:"PATCH", 
                    headers:{ 
                        'content-type':"Application/json",
                         Auth:'Get token from'
                    } ,
                    body:JSON.stringify(updateObj)
            })
              
           updateCard(updateObj);

    }catch(err){ 
                 snackbar(err,'error');
    }finally{ 
         spinner.classList.add('d-none');
    } 

}


function updateCard(){ 
    let update = localStorage.getItem('editId');
    let div= document.getElementById(update);
      div.innerHTML = `<div class="card h-100">
                        <div class="card-header text-light text-center bg-info">
                              <h4>Status:${updateObj.completed== 'yes' ? "Completed":'Pending'}</h4>
                        </div>
                        <div class="card-body">
                            
                            <h4>${updateObj.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                             <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-pen-to-square"></i></button>
                             <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-info"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>`

     addTodo.classList.add('d-none');
     updateTodo.classList.remove('d-none');
     div.scrollIntoView({block:"center",behavior:'smooth'});
  
     todoForm.reset();
}


async function onRemove(ele){
     spinner.classList.remove('d-none')
     let removeId= ele.closest('.col-md-4').id;

     let removeUrl = `${todoUrl}/${removeId}`;

     try{ 
        let response =await fetch(removeUrl,{ 
                        method:"DELETE",
                        headers:{ 
                             'content-type':'Application/json'
                        }
                   }) 

                await response.json();    
 let result = await  Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }) ;


         if(result.isConfirmed){ 
             document.getElementById(removeId).remove();

             snackbar('delete successfully', 'success');
         }

 
     }catch(err){ 
         snackbar(err,'error');        
     }
     finally{ 
            spinner.classList.add('d-none');
     }
}







todoForm.addEventListener('submit', onSubmit);

updateTodo.addEventListener('click', onUpdate);