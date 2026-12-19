import {
    Box,
    Button,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    TextField,
    Typography,
} from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CLASSES } from "../character-sheet/char-sheet-constants";
import { HOME_PATH } from "../constants";
import { addCharacter } from "../redux/charactersSlice";

const MIN_LEVEL = 1;
const MAX_LEVEL = 20;

function makeUuid() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return "" + Date.now() + "-" + Math.random().toString(16).slice(2);
}

function CharacterCreation(props) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.user);

    const [name, setName] = React.useState("");
    const [selectedClass, setSelectedClass] = React.useState("");
    const [level, setLevel] = React.useState(MIN_LEVEL);
    const [submitted, setSubmitted] = React.useState(false);

    const nameError = name.trim() === "";
    const classError = selectedClass === "";

    const handleLevelButton = (event) => {
        if (event.currentTarget.name === "lvlUp") {
            setLevel((current) => Math.min(MAX_LEVEL, current + 1));
        } else {
            setLevel((current) => Math.max(MIN_LEVEL, current - 1));
        }
    };

    const handleCreate = () => {
        setSubmitted(true);
        if (nameError || classError) {
            return;
        }
        dispatch(
            addCharacter({
                uuid: makeUuid(),
                account: user.uuid,
                name: name.trim(),
                class: selectedClass,
                level: level,
            })
        );
        navigate(HOME_PATH);
    };

    return (
        <Box minHeight="100vh" bgcolor="#282828" color="#e0e0e0">
            <Box maxWidth="sm" margin="auto" padding={4}>
                <Paper elevation={3} sx={{ padding: 4, bgcolor: "#3a3a3a" }}>
                    <Grid container direction="column" spacing={3}>
                        <Grid item>
                            <Typography variant="h3" textAlign="center">
                                Create a Character
                            </Typography>
                        </Grid>
                        <Grid item>
                            <TextField
                                fullWidth
                                label="Character Name"
                                variant="outlined"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                error={submitted && nameError}
                                helperText={
                                    submitted && nameError
                                        ? "Name your character"
                                        : ""
                                }
                            />
                        </Grid>
                        <Grid item>
                            <FormControl fullWidth>
                                <InputLabel id="class-select-label">Class</InputLabel>
                                <Select
                                    labelId="class-select-label"
                                    label="Class"
                                    value={selectedClass}
                                    onChange={(event) =>
                                        setSelectedClass(event.target.value)
                                    }
                                    error={submitted && classError}
                                >
                                    {CLASSES.filter((entry) => entry !== "").map(
                                        (entry) => (
                                            <MenuItem key={entry} value={entry}>
                                                {entry}
                                            </MenuItem>
                                        )
                                    )}
                                </Select>
                                {submitted && classError ? (
                                    <Typography variant="caption" color="error">
                                        Choose a class
                                    </Typography>
                                ) : null}
                            </FormControl>
                        </Grid>
                        <Grid item>
                            <Grid container direction="row" spacing={2} alignItems="center">
                                <Grid item>
                                    <Typography>Level</Typography>
                                </Grid>
                                <Grid item>
                                    <Button
                                        name="lvlDown"
                                        variant="outlined"
                                        onClick={handleLevelButton}
                                    >
                                        -
                                    </Button>
                                </Grid>
                                <Grid item>
                                    <Typography variant="h5">{level}</Typography>
                                </Grid>
                                <Grid item>
                                    <Button
                                        name="lvlUp"
                                        variant="outlined"
                                        onClick={handleLevelButton}
                                    >
                                        +
                                    </Button>
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid item textAlign="center">
                            <Button
                                variant="contained"
                                size="large"
                                onClick={handleCreate}
                            >
                                Create Character
                            </Button>
                        </Grid>
                    </Grid>
                </Paper>
            </Box>
        </Box>
    );
}

export default CharacterCreation;
