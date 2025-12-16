import laptop from "../model/laptops.js";

const createlaptop = async (req,res) => {
    console.log(req);
    
    const newlaptop = req.body;
    // console.log(newlaptop);
    

    try {
        const userInfo = req.userInfo.userId;
        console.log(userInfo);
        if(!newlaptop){
            return res.status(400).json(
                {
                    success:false,
                    message: 'no details found',
                }
            )
        }

        const newlaptopcreated = await laptop.create(newlaptop);
        if (!newlaptopcreated) {
         return   res.status(401).json(
                {
                    success:false,
                    message: 'laptop details failed to create',
                }
            )
        }
      return  res.status(201).json(
                {
                    success:true,
                    message: 'laptop details created sucessfully',
                    data: newlaptopcreated,
                }
            )
            // console.log(newlaptopcreated);
            


    } catch (error) {
        console.log(error);
        
    }
    
}

export {  createlaptop };