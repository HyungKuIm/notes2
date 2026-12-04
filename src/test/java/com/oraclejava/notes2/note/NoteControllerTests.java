package com.oraclejava.notes2.note;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.jayway.jsonpath.JsonPath;

@SpringBootTest
@AutoConfigureMockMvc
class NoteControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void crudLifecycle() throws Exception {
		String body = mockMvc.perform(post("/notes")
				.contentType(MediaType.APPLICATION_JSON)
				.content("{\"title\":\"First\",\"content\":\"hello\"}"))
				.andExpect(status().isCreated())
				.andExpect(header().exists("Location"))
				.andExpect(jsonPath("$.title").value("First"))
				.andReturn().getResponse().getContentAsString();
		Number id = JsonPath.read(body, "$.id");

		mockMvc.perform(get("/notes/" + id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.content").value("hello"));

		mockMvc.perform(get("/notes"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == " + id + ")]").exists());

		mockMvc.perform(put("/notes/" + id)
				.contentType(MediaType.APPLICATION_JSON)
				.content("{\"title\":\"Updated\",\"content\":\"bye\"}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.title").value("Updated"));

		mockMvc.perform(delete("/notes/" + id))
				.andExpect(status().isNoContent());

		mockMvc.perform(get("/notes/" + id))
				.andExpect(status().isNotFound());
	}

	@Test
	void createWithBlankTitleReturnsBadRequest() throws Exception {
		mockMvc.perform(post("/notes")
				.contentType(MediaType.APPLICATION_JSON)
				.content("{\"title\":\" \",\"content\":\"x\"}"))
				.andExpect(status().isBadRequest());
	}

	@Test
	void deleteMissingNoteReturnsNotFound() throws Exception {
		mockMvc.perform(delete("/notes/999999"))
				.andExpect(status().isNotFound());
	}

}
