import React, {useEffect, useState} from 'react'

const SerchApp = () => {
    const [user, setUser] = useState([])
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(false)


    

    useEffect(() => {
      const getData = async () => {
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await response.json()

            setUser(data)
            console.log(data)
            setLoading(false)
        } catch(error) {
            console.log("Something wrong", error);
            setLoading(false)
        }
      }

      getData()
    }, [])

    if(loading && <p>Loading...</p>)

    useEffect(() => {
      const timer = setTimeout(() => {
        if(search.trim() !== ""){
            getaData(search)
        }
      }, 1000)
      return () => clearTimeout(timer)
    }, [search])

    const filterUserData = user.filter((item) =>{
        item.name.toLocaleLowerCase().includes(search.toLowerCase())
    })
    
    
  return (
    <div>
        <h1>Search Application</h1>

        <input type="text" placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} />

        {loading && <p>Loading...</p>}

        {/* {filterUserData.length === 0 ? (
            <p>No User Data</p>
        ): (
            filterUserData.map(item => {
                <div>
                    <h2>Name : {item.name}</h2>
                    <p>Email : {item.email}</p>
                    <p>Company : {item.company}</p>
                </div>
            })
        // )} */} 

        {/* By using this My elements are not showing on screen even i have used filter to filter element in search but still not showing and when i use user.map then it shows my element...Why? */}

        {user.map(item => (
            <p><b>Name: </b>{item.name} -- <b>Email: </b> {item.email} -- <b>Company : </b>{item.company.bs}</p>
        ))}
    </div>
  )
}

export default SerchApp

