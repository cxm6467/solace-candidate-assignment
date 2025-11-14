"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Chip,
  Stack,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

interface AddAdvocateModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AdvocateFormData) => void;
  isSubmitting: boolean;
}

export interface AdvocateFormData {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: string;
}

const DEGREE_OPTIONS = ["MD", "PhD", "MSW", "PsyD", "LCSW", "LMFT", "MSc"];
const COMMON_SPECIALTIES = [
  "LGBTQ",
  "Bipolar",
  "Medication/Prescribing",
  "Suicide History/Attempts",
  "General Mental Health (anxiety, depression, stress, grief, life transitions)",
  "Men's issues",
  "Relationship Issues (family, friends, couple, etc)",
  "Trauma & PTSD",
  "Personality disorders",
  "Personal growth",
  "Substance use/abuse",
  "Pediatrics",
  "Women's issues (post-partum, infertility, family planning)",
  "Chronic pain",
  "Weight loss & nutrition",
  "Eating disorders",
  "Diabetic Diet and nutrition",
  "Coaching (leadership, career, academic and wellness)",
  "Life coaching",
  "Obsessive-compulsive disorders",
  "Neuropsychological evaluations & testing (ADHD testing)",
];

const initialFormState: AdvocateFormData = {
  firstName: "",
  lastName: "",
  city: "",
  degree: "",
  specialties: [],
  yearsOfExperience: 0,
  phoneNumber: "",
};

export default function AddAdvocateModal({
  open,
  onClose,
  onSubmit,
  isSubmitting,
}: AddAdvocateModalProps) {
  const [formData, setFormData] = useState<AdvocateFormData>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof AdvocateFormData, string>>>({});
  const [customSpecialty, setCustomSpecialty] = useState("");

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AdvocateFormData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.degree) {
      newErrors.degree = "Degree is required";
    }

    if (formData.specialties.length === 0) {
      newErrors.specialties = "At least one specialty is required";
    }

    if (formData.yearsOfExperience < 0) {
      newErrors.yearsOfExperience = "Years of experience must be 0 or greater";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else {
      const cleaned = formData.phoneNumber.replace(/\D/g, "");
      if (cleaned.length !== 10) {
        newErrors.phoneNumber = "Phone number must be 10 digits";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors({});
    setCustomSpecialty("");
    onClose();
  };

  const handleAddSpecialty = (specialty: string) => {
    if (specialty && !formData.specialties.includes(specialty)) {
      setFormData({
        ...formData,
        specialties: [...formData.specialties, specialty],
      });
      setErrors({ ...errors, specialties: undefined });
    }
  };

  const handleRemoveSpecialty = (specialty: string) => {
    setFormData({
      ...formData,
      specialties: formData.specialties.filter((s) => s !== specialty),
    });
  };

  const handleAddCustomSpecialty = () => {
    if (customSpecialty.trim()) {
      handleAddSpecialty(customSpecialty.trim());
      setCustomSpecialty("");
    }
  };

  /**
   * Formats a phone number string to (XXX) XXX-XXXX format
   * @param value - Raw phone number input
   * @returns Formatted phone number string
   */
  const formatPhoneNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, "");

    if (cleaned.length <= 3) {
      return cleaned;
    } else if (cleaned.length <= 6) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    } else {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData({ ...formData, phoneNumber: formatted });
    if (errors.phoneNumber) {
      setErrors({ ...errors, phoneNumber: undefined });
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="add-advocate-dialog-title"
    >
      <DialogTitle id="add-advocate-dialog-title">Add New Advocate</DialogTitle>
      <DialogContent dividers>
        <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
          {/* Name Fields */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              error={!!errors.firstName}
              helperText={errors.firstName}
              fullWidth
              required
              autoFocus
            />
            <TextField
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              error={!!errors.lastName}
              helperText={errors.lastName}
              fullWidth
              required
            />
          </Box>

          {/* City and Degree */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              error={!!errors.city}
              helperText={errors.city}
              fullWidth
              required
            />
            <FormControl fullWidth required error={!!errors.degree}>
              <InputLabel>Degree</InputLabel>
              <Select
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                label="Degree"
              >
                {DEGREE_OPTIONS.map((degree) => (
                  <MenuItem key={degree} value={degree}>
                    {degree}
                  </MenuItem>
                ))}
              </Select>
              {errors.degree && <FormHelperText>{errors.degree}</FormHelperText>}
            </FormControl>
          </Box>

          {/* Years of Experience and Phone */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Years of Experience"
              type="number"
              value={formData.yearsOfExperience}
              onChange={(e) =>
                setFormData({ ...formData, yearsOfExperience: parseInt(e.target.value) || 0 })
              }
              error={!!errors.yearsOfExperience}
              helperText={errors.yearsOfExperience}
              fullWidth
              required
              inputProps={{ min: 0 }}
            />
            <TextField
              label="Phone Number"
              value={formData.phoneNumber}
              onChange={handlePhoneNumberChange}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber || "10-digit phone number"}
              fullWidth
              required
              placeholder="(555) 123-4567"
            />
          </Box>

          {/* Specialties */}
          <FormControl fullWidth required error={!!errors.specialties}>
            <InputLabel>Select Specialties</InputLabel>
            <Select
              value=""
              onChange={(e) => handleAddSpecialty(e.target.value)}
              label="Select Specialties"
            >
              {COMMON_SPECIALTIES.filter((s) => !formData.specialties.includes(s)).map(
                (specialty) => (
                  <MenuItem key={specialty} value={specialty}>
                    {specialty}
                  </MenuItem>
                )
              )}
            </Select>
            {errors.specialties && <FormHelperText>{errors.specialties}</FormHelperText>}
          </FormControl>

          {/* Custom Specialty */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Add Custom Specialty"
              value={customSpecialty}
              onChange={(e) => setCustomSpecialty(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddCustomSpecialty();
                }
              }}
              fullWidth
              placeholder="Type and press Enter or click Add"
            />
            <Button
              variant="outlined"
              onClick={handleAddCustomSpecialty}
              disabled={!customSpecialty.trim()}
              startIcon={<AddIcon />}
            >
              Add
            </Button>
          </Box>

          {/* Selected Specialties */}
          {formData.specialties.length > 0 && (
            <Box>
              <InputLabel sx={{ mb: 1 }}>Selected Specialties ({formData.specialties.length})</InputLabel>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {formData.specialties.map((specialty) => (
                  <Chip
                    key={specialty}
                    label={specialty}
                    onDelete={() => handleRemoveSpecialty(specialty)}
                    deleteIcon={<CloseIcon />}
                    color="primary"
                  />
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
          startIcon={<AddIcon />}
        >
          {isSubmitting ? "Adding..." : "Add Advocate"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
