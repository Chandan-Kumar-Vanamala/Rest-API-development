package com.example.telstra_starter_repo_actuator;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/actuate")
public class ActuatorController {

    private final SimCardRepository simCardRepository;

    public ActuatorController(SimCardRepository simCardRepository) {
        this.simCardRepository = simCardRepository;
    }

    @PostMapping("/customer")
    public ResponseEntity<BooleanResponse> receiveICCID(@RequestBody CustomerDTO customerDTO)
    {
        System.out.println("Received ICCID");
        System.out.println("Customer ICCID:"+customerDTO.getIccid());

        if (simCardRepository.existsByIccid(customerDTO.getIccid())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "iccid already exists");
        }

        boolean success = true;
        customerDTO.setSuccess(success);

        SimCard simCard = new SimCard(customerDTO.getIccid(), customerDTO.getEmail(), success);
        simCardRepository.save(simCard);

        return ResponseEntity.ok(new BooleanResponse(customerDTO.getSuccess()));
    }

    @GetMapping("/activation/{id}")
    public SimCard activation(@PathVariable("id") long id) {
        return simCardRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "sim card activation not found"
            ));
    }

    @GetMapping("/activation")
    public List<SimCard> activations() {
        return simCardRepository.findAll();
    }
}
