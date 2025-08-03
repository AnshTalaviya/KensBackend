const sliderModel = require("./Slider.model")

const SliderController = {
    AddSlide: async (req, res) => {
        try {
            const { MoviesId } = req.body
            const { img } = req.file
            console.log(req.body,req.file);

            const imageUrl = await claudUplode(img.path, 'slider')
            if (!img || !MoviesId) return res.status(404).send({ message: "missing dipendecy" })
            const result = await sliderModel.create({ ...req.body, img: imageUrl })
            if (!result) return res.status(500).send({ message: "somthin went wrong" })
            return res.status(200).send({ message: "succsess" })
        } catch (error) {
            console.log(error)
            res.status(500).send({ message: "Internal server error" })
        }
    },
    ListSlider: async (req, res) => {
        try {
            const result = await sliderModel.find().populate('MoviesId')
            if (!result) return res.status(500).send({ message: "somthin went wrong" })
            return res.status(200).send({ message: "succsess", data: result })

        } catch (error) {
            console.log(error)
            res.status(500).send({ message: "Internal server error" })
        }
    },
    removeSlide: async (req, res) => {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).send({ message: "Slide ID is required" });

            const result = await sliderModel.findByIdAndDelete(id);
            if (!result) return res.status(404).send({ message: "Slide not found" });

            return res.status(200).send({ message: "Slide removed successfully" });
        } catch (error) {
            console.log(error);
            res.status(500).send({ message: "Internal server error" });
        }
    }
}

module.exports = SliderController