export const Contact = () => {
    const handleFormSubmit = (formData) => {
        const formInputData = Object.fromEntries(formData.entries());

    }
    return <section className="section-contact">
        <h2 className="container-title">Contact Us</h2>
        <div className="contact-wrapper container">
            <form action={handleFormSubmit}>
                <input type="text" required autoComplete="off" placeholder="Enter your name" name="username" />
                <input type="email" required autoComplete="off" placeholder="Enter your email" name="email" className="form-control" />
                <textarea required autoComplete="off" placeholder="Enter your message" name="message" className="form-control" rows="10" ></textarea>
                <button type="submit" >Send</button>
            </form>
        </div>
    </section>
}