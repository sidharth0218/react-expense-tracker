export default function Test({name="Guest",age="Unknown",hobbies}) {
 return <><h2>Full stack developer {name} is {age} years old</h2><ul>{hobbies.map((hobby,index)=><li key={index}>{hobby}</li>)}</ul></>
}