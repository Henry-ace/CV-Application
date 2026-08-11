import { useState } from "react"






const experienceObj = (id, company, position, startDate, endDate, location, description) => {
  const obj = {
    hidden: false,
    id,
    company,
    position,
    startDate,
    endDate, 
    location,
    description
  }
  return obj
}

const ExperienceSection = ({experience, addExperience, setExperienceDraft, handleExperienceChange, experienceDraft, onShow, isActive, toggleVisibility, setExperience, deleteBtn}) => {

   const [showForm, setShowForm] = useState(false)

   const handleExperience = () => {

        if(!experienceDraft.company || !experienceDraft.position || !experienceDraft.startDate || !experienceDraft.endDate || !experienceDraft.location || !experienceDraft.description) return
        
        const newObj = experienceObj(crypto.randomUUID(), experienceDraft.company, experienceDraft.position, experienceDraft.startDate, experienceDraft.endDate, experienceDraft.location, experienceDraft.description)

      setExperienceDraft({
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      location: "",
      description: "",
    })

      addExperience(newObj)

      setShowForm(false)
    }
    

   return (
      <>
       <div className="panel accordion-panel">
          <div className="accordion" onClick={onShow}>
            <div className="left">&#128188; Experience</div>
            <span className="chevron">&#9662;</span>
          </div>

          {isActive ? (
            <div className="accordion-body">

              {!showForm ? (
                <>
                  {experience.length > 0 && (
                    <div className="item-list">
                      {experience.map((exp, index) => (
                        <div className={`item-row ${exp.hidden ? "hidden-item" : ""}`} key={index} data-id={exp.id} >
                          <span>{exp.company}</span>
                          <div className="icon-container">
                            <div className="icon-container">
                           <button
  type="button"
  className="eye-btn"
  onClick={() => toggleVisibility(exp.id, setExperience)}
  aria-label={exp.hidden ? "Show education entry" : "Hide education entry"}
>
  {exp.hidden ? (
    // eye-off
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.5 9.5 0 0112 5c5 0 9 4 10 7-.4 1.1-1 2.2-1.9 3.2M6.6 6.6C4.5 8 3 10 2 12c1 3 5 7 10 7 1.3 0 2.5-.3 3.6-.7" />
    </svg>
  ) : (
    // eye
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )}
</button>
                <button
  type="button"
  className="delete-btn"
  onClick={() => deleteBtn(exp.id, setExperience)}
  aria-label="Delete education entry"
>
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
</button>
                          </div>
                          </div>
                         
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="empty-state">
                    <button
                      type="button"
                      className="btn-add-pill"
                      onClick={() => setShowForm(true)}
                    >
                      <span className="plus">+</span> Experience
                    </button>
                  </div>
                </>
              ) : (
                <form className="field-group">
                  <div className="field" >
                    <label htmlFor="expCompany">Company</label>
                    <input
                      name="company"
                      type="text"

                      value={experienceDraft.company}
                      onChange={handleExperienceChange}
                      placeholder="Enter company name"
                      id="expCompany"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="expPosition">Position</label>
                    <input
                      name="position"
                      type="text"
                      value={experienceDraft.position}
                      onChange={handleExperienceChange}
                      placeholder="Enter position"
                      id="expPosition"
                    />
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="expStartDate">Start date</label>
                      <input
                        name="startDate"
                        type="text"
                        value={experienceDraft.startDate}
                        onChange={handleExperienceChange}
                        placeholder="Enter start date"
                        id="expStartDate"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="expEndDate">End date</label>
                      <input
                        name="endDate"
                        type="text"
                        value={experienceDraft.endDate}
                        onChange={handleExperienceChange}
                        placeholder="Enter end date"
                        id="expEndDate"
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="expLocation">Location</label>
                    <input
                      name="location"
                      type="text"
                      value={experienceDraft.location}
                      onChange={handleExperienceChange}
                      placeholder="Enter location"
                      id="expLocation"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="expDescription">Description</label>
                    <textarea
                      name="description"
                      value={experienceDraft.description}
                      onChange={handleExperienceChange}
                      placeholder="Enter description"
                      id="expDescription"
                    />
                  </div>

                  <button type="button" className="btn btn-add" onClick={handleExperience}>
                    Add Experience
                  </button>
                </form>
              )}

            </div>
          ) : ("")}
        </div>  
      </>
   )
}

export default ExperienceSection