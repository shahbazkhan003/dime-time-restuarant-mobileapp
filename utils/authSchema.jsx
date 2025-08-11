import * as Yup from "yup"
const validationSchema = Yup.object().shape({
    email: Yup.string()
    .required("Email is required")
    .email("Invalid email format"),

    pssword: Yup.string()
    .required(8, "Password must be at least 8 character long")
})

export default validationSchema;