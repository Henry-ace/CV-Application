
















const EducationPreview = ({education, educationDraft}) => {
   return (
      <>
          <div className="section-title">Education</div>  
          <section className="entries">
            {

              education.filter(edu => !edu.hidden).map((edu, index) => (
                <div className="entry" key={index}>
                  <div className="entry-meta">
                    <p className="entry-dates" >{edu.startDate} - {edu.endDate}</p>
                    <p className="entry-location" >{edu.location}</p>
                    
                  </div>
                  <div className="entry-content">
                    <p className="entry-title">{edu.school}</p>
                    <p className="entry-subtitle">{edu.degree}</p>
                  </div>
                  
                  
                </div>
              ))
            }
          </section>
          <div className="entry">
            <div className="entry-meta">
                <p className="entry-dates">{educationDraft.startDate} {educationDraft.endDate && ( <span>-</span> )} {educationDraft.endDate}</p>
                <p className="entry-location">{educationDraft.location}</p>
              </div>
              <div className="entry-content">
                <p className="entry-title">{educationDraft.school}</p>
                <p className="entry-subtitle">{educationDraft.degree}</p>  
              </div>
          </div>
      </>
      
   )
}

export default EducationPreview