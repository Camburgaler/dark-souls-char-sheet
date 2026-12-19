import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import charactersReducer, {
    addCharacter,
} from "../redux/charactersSlice";
import rootReducer from "../redux/reducers";
import CharacterCreation from "./CharacterCreation";

test("characters slice stores a created character", () => {
    let state = [];
    state = charactersReducer(
        state,
        addCharacter({
            uuid: "test-uuid",
            account: null,
            name: "Solaire",
            class: "Knight",
            level: 1,
        })
    );
    expect(state).toHaveLength(1);
    expect(state[0].name).toBe("Solaire");
    expect(state[0].class).toBe("Knight");
});

test("renders the character creation form", () => {
    const store = configureStore({
        reducer: rootReducer,
    });
    const { getByText } = render(
        <BrowserRouter>
            <Provider store={store}>
                <CharacterCreation />
            </Provider>
        </BrowserRouter>
    );
    expect(getByText("Create a Character")).toBeTruthy();
});

test("creates a character with a name and class", () => {
    const store = configureStore({
        reducer: rootReducer,
    });
    const { getByLabelText, getByRole, getByText } = render(
        <BrowserRouter>
            <Provider store={store}>
                <CharacterCreation />
            </Provider>
        </BrowserRouter>
    );

    fireEvent.change(getByLabelText("Character Name"), {
        target: { value: "Solaire of Astora" },
    });
    fireEvent.mouseDown(getByRole("combobox"));
    fireEvent.click(getByText("Knight"));
    fireEvent.click(getByText("Create Character"));

    expect(store.getState().characters).toHaveLength(1);
    expect(store.getState().characters[0].name).toBe("Solaire of Astora");
    expect(store.getState().characters[0].class).toBe("Knight");
});
