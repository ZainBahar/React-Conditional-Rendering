function MyComponent({name, isLogin}){
    const trueStatement = <h2 className="true-statement">Welcome {name}</h2>
    const falseStatement = <h2 className="false-statement">You must Login first sir!</h2>

    return(
        isLogin ? trueStatement : falseStatement
    );
    
}

export default MyComponent