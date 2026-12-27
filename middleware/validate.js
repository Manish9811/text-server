export const validate = (schema) => (req,res,next) => {
    const result = schema.safeParse(req.body);

     if (!result.success) {
                console.log(result.error.issues[0].message)

            return res.status(400).json({
                success: false,
                errors: result.error.flatten(),
                message : result.error.issues[0].message
            });
        }


    req.body = result.data;

    next();
}