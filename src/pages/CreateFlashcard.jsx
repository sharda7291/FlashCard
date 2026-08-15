import {
  Formik,
  Form,
  Field,
  FieldArray,
  ErrorMessage,
} from "formik";

import * as Yup from "yup";

import {
  FaTrash,
  FaEdit,
} from "react-icons/fa";

import { MdOutlineFileUpload } from "react-icons/md";

import { useRef } from "react";

import { useDispatch } from "react-redux";

import { useNavigate, Link } from "react-router-dom";

import { addFlashcard } from "../redux/flashcardSlice";

function CreateFlashcard() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const inputRefs = useRef([]);

  // INITIAL VALUES
  const initialValues = {

    group: "",

    description: "",

    image: "",

    terms: [
      {
        term: "",
        definition: "",
        image: "",
      },
    ],
  };

  // VALIDATION
  const validationSchema = Yup.object({

    group: Yup.string()
      .required("Group Name is required"),

    description: Yup.string()
      .required("Description is required"),

    terms: Yup.array().of(

      Yup.object({

        term: Yup.string()
          .required("Term is required"),

        definition: Yup.string()
          .required("Definition is required"),
      })
    ),
  });

  // SUBMIT
  const handleSubmit = (values) => {

    const newFlashcard = {

      id: Date.now(),

      ...values,
    };

    dispatch(addFlashcard(newFlashcard));

    navigate("/flashcards");
  };

  return (

    <div className="min-h-screen bg-[#f6f3ef]">

      {/* NAVBAR */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">

        <div className="flex items-center gap-2">

          <div className="bg-red-600 text-white font-bold px-1 text-xl">
            AI
          </div>

          <h1 className="text-3xl font-medium text-gray-800">
            maBetter
          </h1>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-5xl mx-auto py-10 px-5">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-black mb-8">
          Create Flashcard
        </h2>

        {/* TABS */}
        <div className="flex gap-10 border-b border-gray-300 mb-6">

          <button className="pb-3 border-b-4 border-red-600 text-red-600 font-semibold">
            Create New
          </button>

          <Link to="/flashcards">

            <button className="pb-3 text-[#4f6285] font-medium">
              My Flashcard
            </button>
          </Link>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >

          {({
            values,
            setFieldValue,
          }) => (

            <Form>

              {/* GROUP CARD */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">

                <div className="flex flex-col lg:flex-row gap-5 mb-8">

                  {/* GROUP INPUT */}
                  <div className="flex-1">

                    <label className="block text-[#51627f] font-medium mb-2">
                      Create Group*
                    </label>

                    <Field
                      name="group"
                      placeholder="Enter group name"
                      className="w-full h-14 border border-[#b4bfd3] rounded-md px-4 outline-none focus:border-blue-500"
                    />

                    <ErrorMessage
                      name="group"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* GROUP IMAGE */}
                  <div className="lg:mt-8">

                    <input
                      type="file"
                      accept="image/*"
                      id="groupImage"
                      hidden
                      onChange={(e) => {

                        const file = e.target.files[0];

                        if (file) {

                          const reader = new FileReader();

                          reader.readAsDataURL(file);

                          reader.onloadend = () => {

                            setFieldValue(
                              "image",
                              reader.result
                            );
                          };
                        }
                      }}
                    />

                    <label
                      htmlFor="groupImage"
                      className="h-14 px-10 border border-[#b4bfd3] rounded-md flex items-center gap-3 text-[#3d5afe] font-medium hover:bg-blue-50 cursor-pointer"
                    >

                      <MdOutlineFileUpload size={22} />

                      Upload Image
                    </label>

                    {/* PREVIEW */}
                    {values.image && (

                      <img
                        src={values.image}
                        alt=""
                        className="w-28 h-20 object-cover rounded-md mt-3"
                      />
                    )}
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div>

                  <label className="block text-[#51627f] font-medium mb-2">
                    Add Description
                  </label>

                  <Field
                    as="textarea"
                    name="description"
                    rows="5"
                    placeholder="Write description..."
                    className="w-full border border-[#b4bfd3] rounded-md p-4 outline-none resize-none focus:border-blue-500"
                  />

                  <ErrorMessage
                    name="description"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>

              {/* TERMS CARD */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">

                <FieldArray name="terms">

                  {({
                    push,
                    remove,
                  }) => (

                    <div className="space-y-8">

                      {values.terms.map((item, index) => (

                        <div
                          key={index}
                          className="flex flex-col lg:flex-row gap-5 items-start"
                        >

                          {/* NUMBER */}
                          <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 font-semibold mt-7">

                            {index + 1}
                          </div>

                          {/* TERM */}
                          <div className="flex-1">

                            <label className="block text-[#51627f] font-medium mb-2">
                              Enter Term*
                            </label>

                            <Field
                              innerRef={(el) =>
                                (inputRefs.current[index] = el)
                              }
                              name={`terms.${index}.term`}
                              placeholder="Enter term"
                              className="w-full h-14 border border-[#d0d7e6] rounded-md px-4 outline-none focus:border-blue-500"
                            />

                            <ErrorMessage
                              name={`terms.${index}.term`}
                              component="p"
                              className="text-red-500 text-sm mt-1"
                            />
                          </div>

                          {/* DEFINITION */}
                          <div className="flex-1">

                            <label className="block text-[#51627f] font-medium mb-2">
                              Enter Definition*
                            </label>

                            <Field
                              name={`terms.${index}.definition`}
                              placeholder="Enter definition"
                              className="w-full h-14 border border-[#d0d7e6] rounded-md px-4 outline-none focus:border-blue-500"
                            />

                            <ErrorMessage
                              name={`terms.${index}.definition`}
                              component="p"
                              className="text-red-500 text-sm mt-1"
                            />
                          </div>

                          {/* IMAGE */}
                          <div className="lg:mt-8">

                            <input
                              type="file"
                              accept="image/*"
                              id={`image-${index}`}
                              hidden
                              onChange={(e) => {

                                const file = e.target.files[0];

                                if (file) {

                                  const reader =
                                    new FileReader();

                                  reader.readAsDataURL(file);

                                  reader.onloadend = () => {

                                    setFieldValue(
                                      `terms.${index}.image`,
                                      reader.result
                                    );
                                  };
                                }
                              }}
                            />

                            <label
                              htmlFor={`image-${index}`}
                              className="h-14 px-8 border border-[#c7d2fe] rounded-md text-[#7c83fd] font-medium hover:bg-indigo-50 flex items-center justify-center cursor-pointer"
                            >
                              Select Image
                            </label>

                            {/* PREVIEW */}
                            {item.image && (

                              <img
                                src={item.image}
                                alt=""
                                className="w-28 h-20 object-cover rounded-md mt-3"
                              />
                            )}
                          </div>

                          {/* EDIT */}
                          <button
                            type="button"
                            onClick={() =>
                              inputRefs.current[index]?.focus()
                            }
                            className="text-blue-500 mt-10"
                          >
                            <FaEdit />
                          </button>

                          {/* DELETE */}
                          {values.terms.length > 1 && (

                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="text-red-500 mt-10"
                            >
                              <FaTrash />
                            </button>
                          )}
                        </div>
                      ))}

                      {/* ADD MORE */}
                      <button
                        type="button"
                        onClick={() =>
                          push({
                            term: "",
                            definition: "",
                            image: "",
                          })
                        }
                        className="text-[#8a8cff] font-semibold"
                      >
                        + Add more
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>

              {/* CREATE BUTTON */}
              <div className="flex justify-center mt-14">

                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold px-16 py-4 rounded-md transition"
                >
                  Create
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default CreateFlashcard;