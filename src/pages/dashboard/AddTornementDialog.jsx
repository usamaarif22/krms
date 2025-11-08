import React, { useState } from "react";
import { CardBody, Button, Input, CardFooter } from "@material-tailwind/react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as XLSX from "xlsx";

import { AddTournament } from "../../redux/slices/tournament-slice";
import InputField from "@/widgets/layout/InputField";
import InputDropdownField from "@/widgets/layout/InputDropdownField";
import AppDialog from "@/widgets/layout/AppDialog";
import MismatchPlayersDialog from "./MismatchPlayersDialog";
import {
  FIGHT_STYLE_OPTIONS_ARRAY,
  GENDER_OPTIONS_ARRAY,
  REQUIRED_HEADERS,
} from "@/utils/constants";

const AddTournamentDialog = ({ handleOpen = () => {}, open }) => {
  const dispatch = useDispatch();
  const { openMismatchPlayersModal, mismatchPlayers } = useSelector(
    (store) => store.tournament
  );
  const [fileError, setFileError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      genders: "",
      fightStyle: "",
      file: null,
    },
    onSubmit: async (values) => {
      if (!values.file) {
        setFileError("Please upload a valid Excel file.");
        return;
      }

      const isValid = await validateExcelHeaders(values.file);
      if (!isValid.valid) {
        setFileError(
          `Invalid file format. Missing headers: ${isValid.missing.join(", ")}`
        );
        return;
      }

      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("genders", values.genders);
      formData.append("fightStyle", values.fightStyle);
      formData.append("file", values.file); // binary upload

      dispatch(AddTournament(formData));
      handleOpen();
    },
  });

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("file", file);
    setFileError("");
  };

  //  Validate Excel Headers
  const validateExcelHeaders = async (file) => {
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const headers = XLSX.utils.sheet_to_json(sheet, { header: 1 })[0] || [];

    const missing = REQUIRED_HEADERS.filter(
      (header) => !headers.includes(header)
    );

    return { valid: missing.length === 0, missing };
  };

  return (
    <>
      <AppDialog onClose={handleOpen} title="Add Tournament">
        <CardBody className="flex flex-col gap-4">
          <InputField name="name" label="Tournament Name" formik={formik} />
          <InputDropdownField
            name="genders"
            label="Select Gender"
            formik={formik}
            items={GENDER_OPTIONS_ARRAY}
          />
          <InputDropdownField
            name="fightStyle"
            label="Select Fight Style"
            formik={formik}
            items={FIGHT_STYLE_OPTIONS_ARRAY}
          />

          <div className="flex flex-col gap-2">
            <label className="block text-sm font-medium text-gray-700">
              Upload File (CSV / Excel)
            </label>
            <Input
              type="file"
              name="players"
              onChange={handleFileChange}
              accept=".csv, .xlsx, .xls"
              className="block w-full cursor-pointer rounded-lg border border-gray-300 text-sm text-gray-700 focus:outline-none"
            />
            {formik.values.file && (
              <p className="text-sm text-gray-500">
                Selected file: {formik.values.file.name}
              </p>
            )}
            {fileError && <p className="text-sm text-red-500">{fileError}</p>}
          </div>
        </CardBody>

        <CardFooter className="pt-0">
          <Button variant="gradient" fullWidth onClick={formik.handleSubmit}>
            Add Tournament
          </Button>
        </CardFooter>
      </AppDialog>
    </>
  );
};

export default AddTournamentDialog;
