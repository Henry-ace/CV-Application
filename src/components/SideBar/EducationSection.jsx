import { useState } from "react"
















const educationObj = (id, school, degree, startDate, endDate, location) => {
  const obj = {
    hidden: false,
    id,
    school,
    degree,
    startDate,
    endDate, 
    location
  }
  return obj
}

const EducationSection = ({education, setEducationDraft, educationDraft, handleEducationChange, addEducation, onShow, isActive, toggleVisibility, setEducation, deleteBtn }) => {

   const [showForm, setShowForm] = useState(false)

   const handleEducation = () => {

    if(!educationDraft.school || !educationDraft.degree || !educationDraft.startDate || !educationDraft.endDate || !educationDraft.location) return
     
    const newObj = educationObj(crypto.randomUUID(), educationDraft.school, educationDraft.degree, educationDraft.startDate, educationDraft.endDate , educationDraft.location)
  
    setEducationDraft({
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      location: ""
    })
  
    addEducation(newObj)

    setShowForm(false)
   }
     

   return (
      <>
          {/* ---------- Education accordion ---------- */}
        <div className="panel accordion-panel">
          <div className="accordion" onClick={onShow}>
            <div className="left">&#127891; Education</div>
            <span className="chevron">&#9662;</span>
          </div>

          {isActive ? (
            <div className="accordion-body">

              {!showForm ? (
                <>
                  {education.length > 0 && (
                    <div className="item-list">
                      {education.map((edu, index) => (
                        <div className={`item-row ${edu.hidden ? "hidden-item" : ""}`} key={index}>
                          <span>{edu.school}</span>
                          <div className="icon-container">
                           <button
  type="button"
  className="eye-btn"
  onClick={() => toggleVisibility(edu.id, setEducation)}
  aria-label={edu.hidden ? "Show education entry" : "Hide education entry"}
>
  {edu.hidden ? (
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
  onClick={() => deleteBtn(edu.id, setEducation)}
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
                      ))}
                    </div>
                  )}

                  <div className="empty-state">
                    <button
                      type="button"
                      className="btn-add-pill"
                      onClick={() => setShowForm(true)}
                    >
                      <span className="plus">+</span> Education
                    </button>
                  </div>
                </>
              ) : (
                <form className="field-group">
                  <div className="field">
                    <label htmlFor="schoolName">School</label>
                    <input
                      name="school"
                      type="text"
                      value={educationDraft.school}
                      onChange={handleEducationChange}
                      placeholder="Enter school name"
                      id="schoolName"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="degree">Degree</label>
                    <input
                      name="degree"
                      type="text"
                      value={educationDraft.degree}
                      onChange={handleEducationChange}
                      placeholder="Enter degree"
                      id="degree"
                    />
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="startDate">Start date</label>
                      <input
                        name="startDate"
                        type="text"
                        value={educationDraft.startDate}
                        onChange={handleEducationChange}
                        placeholder="Enter start date"
                        id="startDate"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="endDate">End date</label>
                      <input
                        name="endDate"
                        type="text"
                        value={educationDraft.endDate}
                        onChange={handleEducationChange}
                        placeholder="Enter end date"
                        id="endDate"
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="location">Location</label>
                    <input
                      name="location"
                      type="text"
                      value={educationDraft.location}
                      onChange={handleEducationChange}
                      placeholder="Enter location"
                      id="location"
                    />
                  </div>

                  <button type="button" className="btn btn-add" onClick={handleEducation}>
                    Add Education
                  </button>
                </form>
              )}

            </div>
          ) : ("")}
        </div>

      </>
   )
}

export default EducationSection