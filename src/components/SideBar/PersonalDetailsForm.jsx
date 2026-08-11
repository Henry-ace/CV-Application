














const PersonalDetailsForm = ({cvData, onChange}) => {
   return (
      <div className="panel form-panel">
          <h2>Personal Details</h2>

          <form className="field-group">
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input 
              type="text"
              name="name"
              value={cvData.name}
              onChange={onChange}
              placeholder="henry onoja"
              id="name"
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email <span className="tag">recommended</span></label>
              <input 
              type="email"
              name="email"
              value={cvData.email}
              onChange={onChange}
              placeholder="honoja49@gmail.com"
              id="email"
              />
            </div>

            <div className="field">
              <label htmlFor="phoneNumber">Phone number <span className="tag">recommended</span></label>
              <input 
              type="tel"
              name="phoneNumber"
              value={cvData.phoneNumber}
              onChange={onChange}
              placeholder="0907141458"
              id="phoneNumber"
              />
            </div>

            <div className="field">
              <label htmlFor="address">Address <span className="tag">recommended</span></label>
              <input 
              type="text"
              name="address"
              value={cvData.address}
              onChange={onChange}
              placeholder="Lagos, Nigeria"
              id="address"
              />
            </div>
          </form>
        </div>
   )
}


export default PersonalDetailsForm