import * as Yup from "yup"
const validationSchema = Yup.object().shape({
    fullName: Yup.string()
    .required("Email is required"),

    phoneNumber: Yup.string()
    .required("Email is required").matches(/^[0-9]/,"Phone number must be digit")
    .min(11, "Phone number must be at least 11 character long")
})

export default validationSchema;