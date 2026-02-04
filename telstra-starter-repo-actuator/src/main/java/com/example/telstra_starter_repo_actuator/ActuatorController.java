package com.example.telstra_starter_repo_actuator;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/actuate")
public class ActuatorController {
    
    @PostMapping("/customer")
    public ResponseEntity<BooleanResponse> receiveICCID(@RequestBody CustomerDTO customerDTO)
    {
        System.out.println("Received ICCID");
        System.out.println("Customer ICCID:"+customerDTO.getIccid());

        customerDTO.setSuccess(true);

        return ResponseEntity.ok(new BooleanResponse(customerDTO.getSuccess()));
    }
}
