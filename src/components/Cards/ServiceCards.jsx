import './ServiceCard.css'

function ServiceCards({item, key}){
        return(
            <div className='service-card' key={key}
            style={
                {
                    backgroundImage: `url('${item.image}')`
                }
            }>
            <div className='card-info'>
                <p style={{color: "orange",fontWeight: '300', fontSize:'1.3rem'}}> {item.title}</p>
                {/* <p style={{marginTop:'0'}}> {item.description ? item.description : ""}</p> */}
            </div>

            </div>
        )
}

export default ServiceCards