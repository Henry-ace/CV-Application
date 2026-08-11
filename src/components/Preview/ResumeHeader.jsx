











const ResumeHeader = ({cvData}) => {
   return (

      <header className="resume-header">
          <h1> {cvData.name}</h1>
          <div className="contact-row">
            {cvData.email && <span>&#9993;&#65039; {cvData.email}</span>}
            
            {cvData.phoneNumber && <span>&#128222; {cvData.phoneNumber}</span>}
            {cvData.address && <span>&#128205; {cvData.address}</span>}
          </div>
        </header>  
   )
}

export default ResumeHeader