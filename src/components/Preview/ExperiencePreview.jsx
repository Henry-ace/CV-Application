


















const ExperiencePreview = ({experience, experienceDraft}) => {
   return (
      <>
         <div className="section-title">Professional Experience</div>
          <section className="entries">
            {
              experience.filter(exp => !exp.hidden).map((exp, index) => (
                <div className="entry" key={index}>
                  <div className="entry-meta">
                    <p className="entry-dates">{exp.startDate} - {exp.endDate} </p>
                                    
                    <p className="entry-location">{exp.location}</p>
                  </div>
                  <div className="entry-content">
                    <p className="entry-title">{exp.company}</p>
                    <p className="entry-subtitle" >{exp.position}</p>
                  {exp.description && (
                      <p className="entry-description">{exp.description}</p>
                    )}
                    
                  </div>
                  
                </div>
              ))
            }
          </section>
            <div className="entry">
              <div className="entry-meta">
                <p className="entry-dates">{experienceDraft.startDate} {experienceDraft.endDate && ( <span>-</span> )} {experienceDraft.endDate}</p>
                <p className="entry-location">{experienceDraft.location}</p>
              </div>
              <div className="entry-content">
                <p className="entry-title">{experienceDraft.company}</p>
                <p className="entry-subtitle">{experienceDraft.position}</p>  
                <p className="entry-description">{experienceDraft.description}</p>
              </div>
            
          </div>
      </>
   )
}

export default ExperiencePreview